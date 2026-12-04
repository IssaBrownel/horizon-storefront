# Publish Horizon on Render

The Horizon backend uses Express and SQLite. This Blueprint configures a Node 22 web service and a persistent disk for account data. Render requires a paid service plan for persistent disks; review the plan and disk charges in Render before creating the service.

## Prepare the repository

1. Create a private GitHub repository and push this project to it. Do not add `.env`, `node_modules`, or `data/`; they are ignored.
2. Keep `render.yaml` and `.node-version` at the project root.

## Create the Render service

1. Sign in to Render and choose **New → Blueprint**.
2. Connect the private GitHub repository and select this project.
3. Review the `horizon-storefront` web service and persistent disk plan, then create the Blueprint.
4. When prompted, enter your email provider's SMTP host, username, password, and sender address. Keep these values in Render's environment settings; never commit them to the repository.
5. Wait for the deploy to finish, then open the HTTPS URL Render assigns to the service.

Render generates `AUTH_CODE_SECRET`, uses the assigned external URL for OAuth callbacks, and stores the SQLite database on the persistent disk. Email sign-up will not work until SMTP is configured. Google and Apple sign-in are optional and need provider credentials and callback URLs configured separately.

The storefront's checkout, order tracking, downloads, developer metrics, and uploads are still demo behavior; deploying the website does not connect payment processing, shipping, or game installers.
