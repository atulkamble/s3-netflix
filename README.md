# Framehouse | Amazon S3 Static Video Website

Build a small streaming-style website and learn how Amazon S3 serves HTML, CSS, and video. The homepage includes a cinematic feature, an in-page player for the original six-second animation, and a scrollable catalog with search and genre filters, and a watchlist saved in your browser. It uses plain HTML, CSS, and JavaScript. Signal Study is bundled for S3 hosting. Four Blender Foundation films and their thumbnails load over HTTPS from Google's sample media bucket.

**Request flow:** Browser → S3 website endpoint → HTML, CSS, and MP4 objects in the bucket.

| File | Purpose |
| --- | --- |
| `site/index.html` | Home page and video player |
| `site/styles.css` | Responsive page styling |
| `site/app.js` | Video dialog, search, filters, and watchlist |
| `site/error.html` | Custom error page |
| `site/media/signal-study.mp4` | Silent H.264 demo clip |
| `site/media/signal-study.jpg` | Thumbnail extracted from the clip |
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
2. Create a folder named `media`. Open it and upload `signal-study.mp4` and `signal-study.jpg` from `site/media/`.
3. Confirm that the object keys are `index.html`, `styles.css`, `app.js`, `error.html`, `media/signal-study.mp4`, and `media/signal-study.jpg`.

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

Open the **HTTP** bucket website endpoint in a browser. Direct S3 website endpoints support HTTP only. Confirm that the page is styled, the artwork appears, the genre filters respond, and each movie plays and seeks. Then open `/missing-page` to check the custom error page. See the [verification guide](docs/verification.md) for terminal checks.

## 7. Clean up

In the S3 console, select the lab bucket and choose **Empty**. Once empty, select **Delete** and confirm the exact bucket name. S3 storage, requests, and outbound transfer can incur charges while the lab is online.

[AWS documentation for static website hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/HostingWebsiteOnS3Setup.html)

## Media credits

- Featured photograph: [Mountain lake on Unsplash](https://unsplash.com/photos/3fH-Ymc1ylg).
- **Signal Study** is the original bundled clip.
- **Big Buck Bunny** (2008) · [Blender Foundation project](https://peach.blender.org/) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · [MP4](https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4)
- **Sintel** (2010) · [Blender Foundation project](https://durian.blender.org/) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · [MP4](https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4)
- **Tears of Steel** (2012) · [Blender Foundation project](https://mango.blender.org/) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · [MP4](https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4)
- **Elephants Dream** (2006) · [Blender Foundation project](https://orange.blender.org/) · [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) · [MP4](https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4)

To host the four films from S3, obtain copies from their project pages, retain their credits, put the MP4s under `site/media/`, and change each movie link to its local MP4 path before syncing the site.
