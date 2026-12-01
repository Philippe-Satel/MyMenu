"""Build the course report draft from verified implementation facts."""
from pathlib import Path
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Polygon
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'output/pdf/MyMenu_Project_Report_Draft.pdf'
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
GREEN = colors.HexColor('#244b3d')
INK = colors.HexColor('#252b27')
MUTED = colors.HexColor('#5d665f')
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='ReportBody', fontName='Helvetica', fontSize=10.5, leading=14, textColor=INK, spaceAfter=8))
styles.add(ParagraphStyle(name='ReportTitle', fontName='Helvetica-Bold', fontSize=25, leading=29, textColor=GREEN, spaceAfter=16))
styles.add(ParagraphStyle(name='ReportHeading', fontName='Helvetica-Bold', fontSize=15, leading=19, textColor=GREEN, spaceBefore=12, spaceAfter=10))
styles.add(ParagraphStyle(name='SmallText', fontName='Helvetica', fontSize=9, leading=12, textColor=MUTED, spaceAfter=8))
styles.add(ParagraphStyle(name='CodeText', fontName='Courier', fontSize=8.5, leading=12, spaceAfter=10))
story = []

def paragraph(text, style='ReportBody'):
    return Paragraph(text, styles[style])

def p(text):
    story.append(paragraph(text))

def heading(text):
    story.append(paragraph(text, 'ReportHeading'))

def table(rows, widths):
    data = [[paragraph(escape(str(cell)), 'SmallText') for cell in row] for row in rows]
    item = Table(data, colWidths=widths, hAlign='LEFT')
    item.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#e4eee6')),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor('#c9d1c7')),
        ('INNERGRID', (0, 0), (-1, -1), 0.3, colors.HexColor('#dedbd0')),
        ('LEFTPADDING', (0, 0), (-1, -1), 8), ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)
    ]))
    story.append(item)
    story.append(Spacer(1, 8))

def next_page():
    story.append(PageBreak())

story.append(paragraph('MyMenu', 'ReportTitle'))
p('SOEN 287 - Fall 2026<br/>Philippe Satel<br/>Implementation report draft - December 1, 2026')
p('Submission deadline confirmed by the author: December 3. Assigned demo confirmed by the author: December 8. This draft records implemented behaviour and observed checks. Philippe must review the explanations and final submission details before submitting.')
heading('Product and intended users')
p('MyMenu helps students who already cook organise familiar dishes and manually plan meals. A dish requires only a name. Optional notes, a photo, and a preparation estimate can be added gradually. The weekly planner connects that collection to local calendar dates and meal slots.')
heading('Implemented workflow')
p('Visitors can explore a public sample and use live search/time filters. Registered users log in to a private dashboard, create and edit dishes, upload or remove photos, and delete dishes with a warning about affected plans. The planner supports one dish per date/meal slot, optional eating times, moves and replacement confirmation. A next-meal preview shows a preparation start only when both required time inputs exist.')
heading('Architecture')
drawing = Drawing(500, 130)
boxes = [(0, 'Browser', 'HTML, CSS, JavaScript'), (178, 'Express', 'Sessions and routes'), (356, 'Private files', 'JSON, photos, sessions')]
for x, title, detail in boxes:
    drawing.add(Rect(x, 42, 144, 65, rx=6, fillColor=colors.HexColor('#e4eee6'), strokeColor=GREEN))
    drawing.add(String(x + 72, 83, title, textAnchor='middle', fontName='Helvetica-Bold', fontSize=11, fillColor=GREEN))
    drawing.add(String(x + 72, 63, detail, textAnchor='middle', fontName='Helvetica', fontSize=8.5, fillColor=INK))
for left, right in [(145, 176), (323, 354)]:
    drawing.add(Line(left, 75, right, 75, strokeColor=GREEN))
    drawing.add(Polygon([right,75,right-6,79,right-6,71], fillColor=GREEN, strokeColor=GREEN))
drawing.add(String(250, 15, 'Requests and responses use HTTP locally; hosted deployment requires HTTPS.', textAnchor='middle', fontSize=9, fillColor=MUTED))
story.append(drawing)
p('Node runs Express. Public assets come from public/. The dashboard HTML is outside that directory and requires a session. Browser JavaScript calls JSON endpoints and builds user content with textContent. One storage helper serializes record changes and replaces a complete JSON snapshot using a temporary-file rename.')

next_page()
story.append(paragraph('Data and server structure', 'ReportTitle'))
p('The application uses one private database.json with schemaVersion, users, dishes, and plans arrays. Keeping dishes and their references in one snapshot lets deletion update both collections consistently. Generated UUIDs identify records; the session determines ownership.')
table([
    ['Record', 'Stored fields and relationships'],
    ['User', 'id, email, passwordHash, createdAt. Email is normalized to lowercase. No plaintext password is stored.'],
    ['Dish', 'id, ownerId, name, description, prepMinutes, ingredients, instructions, photo, updatedAt. photo is a server-generated WebP filename or null.'],
    ['Planned meal', 'id, ownerId, date (YYYY-MM-DD), slot, dishId, eatingTime (HH:MM or empty). dishId must refer to a dish owned by the same account.'],
    ['Session', 'Stored by express-session/session-file-store under sessions/. It contains the signed-in user ID, CSRF token, and expiry metadata. The browser receives an HttpOnly session cookie.']
], [100, 400])
heading('Input rules')
p('Names are required, at most 80 characters. Description is at most 240, ingredients 5,000, and instructions 10,000. Preparation is an integer from 1 to 1,440 minutes or unknown. JPEG, PNG, and WebP uploads have a 5 MB limit and a 25-megapixel decode limit. The server decodes and converts valid images to WebP at a maximum 1,600 by 1,600 pixels.')
p('The planner accepts dates from 2000 through 2100 and breakfast/lunch/dinner slots. Duplicate dish names are allowed. One account has one assignment per date/slot. Moving into an occupied slot replaces the target after browser confirmation. The server enforces the single-slot rule independently of the interface.')
heading('Request handlers')
table([
    ['Endpoint', 'Responsibility'],
    ['GET /api/auth', 'Return the current public account information and a CSRF token.'],
    ['POST /api/auth/register, login, logout', 'Validate credentials, hash/compare passwords, renew or destroy sessions.'],
    ['GET /api/menu', 'Load only this account\'s dishes and assignments.'],
    ['POST /api/dishes; GET/PUT/DELETE /api/dishes/:id', 'Create, inspect, update, and remove owned dishes. GET /api/dishes/:id/photo checks ownership before file delivery.'],
    ['PUT /api/plans; PUT/DELETE /api/plans/:id', 'Assign, replace, move, or remove owned planned meals.']
], [218, 282])

next_page()
story.append(paragraph('Security and verification', 'ReportTitle'))
p('Untrusted input enters through account fields, dish text, times, IDs, uploads, and direct HTTP requests. The server checks types, lengths, formats, calendar validity, and references. Browser checks provide feedback while server checks enforce the rules.')
table([
    ['Risk', 'Implemented defence and evidence'],
    ['Cross-account access', 'Every private read/change uses session.userId and checks the record owner. Two-account tests reject copied dish/photo URLs, edits, deletions, and foreign-dish planning.'],
    ['Stored cross-site scripting', 'User text enters the DOM through textContent. The browser test displayed an img/onerror string literally and created no image element from that title. Helmet also limits scripts to the same origin.'],
    ['Forged account changes', 'Mutations require the session CSRF token in a header and reject a conflicting Origin. Tests reject missing/incorrect tokens and a foreign origin.'],
    ['Password/session abuse', 'bcrypt hashes use cost 12. Login renews the session; logout destroys it. Cookies are HttpOnly/SameSite=Lax, and Secure in production. Login/registration attempts have rate limits.'],
    ['Unsafe uploads', 'Multer bounds request parts and size. Sharp decodes actual image bytes, strips metadata, and re-encodes. Private generated paths and authenticated file delivery prevent public image access.'],
    ['Partial or competing writes', 'One queued update changes a cloned snapshot, validates it, writes a temporary file, and renames it. Concurrent-save tests retain all dishes. Invalid stored JSON is preserved on startup failure.']
], [118, 382])
heading('Observed test results')
p('The final recorded Node test run has 13 passing tests including subtests. Coverage includes registration/login, password hashes, session renewal and logout, name-only CRUD, invalid input, image replacement/removal, over-limit uploads, account isolation, concurrent writes, planner moves/replacement, reference cleanup, restart persistence, corrupt JSON, production secure cookies, and date/filter boundaries. JavaScript syntax checks also pass.')
p('Browser checks cover registration, empty menu, name-only creation, editing, weekly planning, rescheduling, refresh persistence, logout/login, an actual file-picker upload, literal rendering of an HTML attack string, and the missing-estimate filter. Measured widths of 375 and 1,028 pixels had no document overflow. These observations do not establish a real-phone or second-browser test.')

next_page()
story.append(paragraph('AI collaboration and judgment', 'ReportTitle'))
p('The following examples record actual incomplete output and corrections from this project. Prompt/context wording is paraphrased where stated. Philippe should review each example and be ready to explain the resulting code.')
heading('Recovery of an incomplete setup')
p('<b>Prompt/context, paraphrased.</b> Recover the project, verify the recovery note, and complete the first runnable server without overwriting originals. <b>Initial output.</b> The old setup referenced Express and public files, but declared no Express dependency and had an empty public directory. The status note described the setup as missing. <b>Judgment and change.</b> Inspected real files and write access, copied originals with snapshots, installed Express with a lockfile, supplied the referenced files, and verified the HTTP entry point. Historical claims were separated from verified current facts.')
heading('A hidden control still appeared')
p('<b>Prompt/context.</b> Complete the app and verify its browser workflows. <b>Generated result.</b> A photo-removal label had hidden set, but a later .checkbox-row rule declared display:flex with !important. <b>Observed failure.</b> The checkbox appeared for a dish without a photo. <b>Correction.</b> Put the [hidden] rule after the competing display rules. Reloaded the actual form and verified that the control was absent. The HTML attribute, JavaScript property, and CSS cascade had to agree.')
heading('Private photo test returned 404')
p('<b>Prompt/context.</b> Add private photos and verify actual file access with isolated tests. <b>Generated result.</b> sendFile received an absolute path that passed through the hidden temporary test directory. <b>Observed failure.</b> A valid upload saved successfully but its retrieval returned 404. <b>Correction.</b> Passed the validated generated filename with an explicit uploads root. The ownership check remains before delivery. Tests then passed for valid reads, foreign/anonymous rejection, replacement, and removal.')
heading('Ownership check order in a planner update')
p('<b>Prompt/context.</b> Verify that another account cannot modify an existing planned meal. <b>Initial result.</b> The update rejected a foreign dish first and returned 400, while the targeted foreign plan should be unavailable to that account. <b>Correction.</b> Check the requested plan ownership before proceeding with its dish reference. The two-account update now returns 404. Additional tests verify moving into an occupied slot leaves exactly one assignment and deleting a dish removes dependent plans.')

next_page()
story.append(paragraph('Running, limits, and delivery', 'ReportTitle'))
heading('Local setup')
p('Requires Node.js 22.9+ and npm. Tested with Node 24.16.0. Run from the project root.')
story.append(paragraph('npm ci --cache .npm-cache<br/>npm run check<br/>npm test<br/>npm start', 'CodeText'))
p('Open http://127.0.0.1:3000. If occupied, use PORT=3001 npm start and port 3001. Control+C stops the server. An optional .env file supplies PORT, HOST, DATA_DIR, NODE_ENV, and SESSION_SECRET. Development creates a local secret in ignored private data. Production requires a secret of at least 32 characters.')
p('For synthetic local data, stop the server, run npm run seed:demo, and restart. It creates demo@mymenu.test with password Demo-menu-2026! only if absent. Those credentials identify development fixtures. New real accounts start with an empty personal collection.')
heading('Deployment and operational limits')
p('render.yaml prepares one Node service with a persistent disk. JSON, sessions, and photos share DATA_DIR on that disk. A Render account and review of paid service/disk charges are still required. Public deployment, hosted restart persistence, and the proposed student pilot have not been verified. No pilot participation, repeat-use rate, or commercial revenue is claimed.')
p('Storage coordinates one Node process. Stop it before demo seeding. Back up database.json and photos together. Interrupted photo/record changes can leave an unused private file. Account recovery and email verification are future work. Planning is manual. Calendars, billing, runtime AI, and nutrition analysis remain outside the course scope.')
heading('Submission and defense')
p('Review this report against the final code, verify grader access, push the submitted commit and tag it final, and submit the repository URL and report in Moodle by December 3. Prepare 2-3 slides and rehearse the main workflow, one graceful edge case, and a working security demonstration for the assigned December 8 demo. Philippe still needs to practise explaining the implementation and making a small live change.')
heading('Project and technical references')
for reference in [
    'CourseProject2026.pdf, sections 2, 4, 5, and 6. Local supplied course assignment.',
    'MyMenu Project Final Proposal.pdf and MyMenu_Pitch_Deck_Complete_Final.pdf. Local approved product scope.',
    'Express session and upload documentation: expressjs.com/en/resources/middleware/session/ and expressjs.com/en/resources/middleware/multer/.',
    'Render Express deployment and disk guidance: render.com/docs/deploy-node-express-app and render.com/docs/disks. Checked December 1, 2026.'
]:
    story.append(paragraph(escape(reference), 'SmallText'))

def page_decoration(canvas, document):
    canvas.setStrokeColor(colors.HexColor('#dedbd0'))
    canvas.line(46, 42, 566, 42)
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(46, 29, 'MyMenu | SOEN 287 | Review draft - verify before submission')
    canvas.drawRightString(566, 29, str(document.page))

doc = SimpleDocTemplate(str(OUTPUT), pagesize=(612,792), rightMargin=56, leftMargin=56, topMargin=46, bottomMargin=57, title='MyMenu Project Report - Review Draft', author='Philippe Satel')
doc.build(story, onFirstPage=page_decoration, onLaterPages=page_decoration)
print(OUTPUT)
