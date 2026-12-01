# Framehouse | Amazon S3 Static Video Website

Build a small streaming-style website and learn how Amazon S3 serves HTML, CSS, and video. The homepage includes a cinematic feature, an in-page player for the original six-second animation, and a scrollable catalog with search and genre filters, and a watchlist saved in your browser. It uses plain HTML, CSS, and JavaScript. The photographs load from Unsplash over HTTPS.

**Request flow:** Browser → S3 website endpoint → HTML, CSS, and MP4 objects in the bucket.

| File | Purpose |
| --- | --- |
| `site/index.html` | Home page and video player |
| `site/styles.css` | Responsive page styling |
| `site/app.js` | Video dialog, search, filters, and watchlist |
| `site/error.html` | Custom error page |
| `site/media/signal-study.mp4` | Silent H.264 demo clip |
| [aws/bucket-policy.json](aws/bucket-policy.json) | Public object-read policy template |
| [docs/verification.md](docs/verification.md) | Test commands, troubleshooting, and practice |

## 1. Preview locally

~~~bash
git clone https://github.com/atulkamble/s3-netflix.git
cd s3-netflix
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
~~~

Open <http://127.0.0.1:8000>, choose **Play short**, close the player, and try the collection filters. Stop the server with **Ctrl+C**.

## 2. Create a dedicated S3 bucket

1. Open **Amazon S3 → General purpose buckets → Create bucket** in the AWS console.
2. Select a Region and enter a unique bucket name such as `framehouse-lab-<unique-suffix>`.
3. Keep **Bucket owner enforced** for Object Ownership and **SSE-S3** for default encryption. Keep versioning disabled for this lab.
4. Create the bucket. Store only public website content in this lab bucket.

## 3. Upload the site

1. On the bucket's **Objects** tab, select **Upload → Add files**. Upload `index.html`, `styles.css`, `app.js`, and `error.html` from `site/` to the bucket root.
2. Create a folder named `media`. Open it and upload `signal-study.mp4` from `site/media/`.
3. Confirm that the object keys are `index.html`, `styles.css`, `app.js`, `error.html`, and `media/signal-study.mp4`.

If AWS CLI access is already configured, you can upload the same files from the repository root:

~~~bash
BUCKET_NAME='replace-with-your-bucket-name'
aws s3 sync site/ "s3://${BUCKET_NAME}/"
~~~

## 4. Enable static website hosting

1. Open **Properties → Static website hosting → Edit**.
2. Choose **Enable** and **Host a static website**.
3. Enter `index.html` as the **Index document** and `error.html` as the **Error document**, then save.
4. Copy the **Bucket website endpoint** displayed in that section.

## 5. Allow public reads for the lab

1. Open **Permissions → Block public access (bucket settings) → Edit**.
2. Clear **Block all public access** to edit the individual settings. Keep both ACL-related options enabled and clear the two bucket-policy-related options. Save and confirm.
3. Open **Permissions → Bucket policy → Edit** and paste [aws/bucket-policy.json](aws/bucket-policy.json). Replace `YOUR_BUCKET_NAME` with the exact bucket name and save. The policy grants anonymous `s3:GetObject` on objects in this bucket.
4. If account-level or organization-level controls prohibit public policies, use a sandbox account that permits this lab. For a private bucket with an HTTPS frontend, see [CloudFront origin access control](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html).

## 6. Test the website

Open the **HTTP** bucket website endpoint in a browser. Direct S3 website endpoints support HTTP only. Confirm that the page is styled, the photos appear, the genre filters respond, and the clip plays and seeks. Then open `/missing-page` to check the custom error page. See the [verification guide](docs/verification.md) for terminal checks.

## 7. Clean up

In the S3 console, select the lab bucket and choose **Empty**. Once empty, select **Delete** and confirm the exact bucket name. S3 storage, requests, and outbound transfer can incur charges while the lab is online.

[AWS documentation for static website hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/HostingWebsiteOnS3Setup.html)

## Photography

- [Mountain lake](https://unsplash.com/photos/3fH-Ymc1ylg)
- [Tokyo crossing](https://unsplash.com/photos/8nigJItHxkU)
- [Sand dunes](https://unsplash.com/photos/r8eL7SY3lHA)
- [Misty forest](https://unsplash.com/photos/MCGO7Xn9xds)
