# Deployment and private storage

The repository includes render.yaml for one Node web service with a 1 GB persistent disk. Applying it creates paid infrastructure. Review current Render charges in your account before creating the service. No service or paid resource has been created by this coding task.

Philippe explicitly deferred hosting on December 1 and will work through it with the AI in a later session. The local application remains available in the meantime.

## Publish

1. Push the verified code to the existing GitHub repository.
2. In Render, connect that repository and create a Blueprint from render.yaml. Review the service and disk charges before confirming.
3. The build command is `npm ci --cache .npm-cache`; the start command is `npm start`. Node 24.16.0 matches the tested laptop version.
4. The manifest sets NODE_ENV=production, HOST=0.0.0.0, and DATA_DIR=/var/data/mymenu. It generates SESSION_SECRET. Render supplies PORT and HTTPS in front of the Node process.
5. Use a single instance. DATA_DIR contains database.json, sessions/, and photos/. They must all live on the persistent disk. The default temporary filesystem would lose saves during deployment/restarts.
6. Visit the resulting URL. Register two accounts, add dishes/photos/plans, and repeat the account-isolation checks in ACCEPTANCE.md. Restart/redeploy the service, then confirm the data remains.

In production the app requires a session secret of at least 32 characters and sets Secure cookies. It trusts one reverse proxy hop, as expected for this Render setup. Use HTTPS to log in. Keep the same session secret across routine deployments to retain existing sessions. There is no debug/watch mode in `npm start`.

## Backup and restore

Stop the one app process before taking a manual backup. Copy the entire DATA_DIR to a private, separate backup location. Include database.json and photos together so their references stay consistent. The sessions directory can be omitted if signing everyone out after restore is acceptable. Preserve the local session-secret file for a local backup, or securely retain the configured production SESSION_SECRET separately.

To restore, stop the server, restore the complete database/photo pair into DATA_DIR, preserve the existing files as a separate recovery copy, and start one process. Test login, a dish/photo, and a plan. Never place backups under public or commit them to Git.

## Limits

The storage helper serializes writes within one Node process. Run one server per DATA_DIR and stop it before using the demo seeding script. Multiple instances or simultaneous CLI writers are unsupported. Failed post-save photo cleanup can leave an unused private file; it does not grant access to it. A machine-level disk failure or disk-full condition still requires recovery from backup.

The hosted URL, public persistence check, and pilot feedback remain unverified until deployment is completed. The local implementation and deployment configuration do not establish a completed public deployment.

Sources checked December 1, 2026: [Express deployment on Render](https://render.com/docs/deploy-node-express-app), [persistent disk requirements](https://render.com/docs/disks), [Blueprint specification](https://render.com/docs/blueprint-spec).
