# WebPify - WebP Image Converter


## Overview

WebPify is a streamlined and powerful online image converter designed to effortlessly transform your images into the WebP format, offering significant file size reductions without compromising visual quality. Leveraging WebP's superior compression techniques, WebPify makes your images lighter, faster to load, and more efficient for web usage. Developed by **Webdevs**, WebPify is the go-to tool for optimizing images in the modern web ecosystem.

## Features

- **Efficient Image Conversion**: Easily convert images to WebP format with customizable quality settings.
- **Batch Conversion**: Upload and process multiple images at once, saving time and effort.
- **Adjustable Compression**: Fine-tune the image quality and compression level with an intuitive slider.
- **Resize Images**: Option to adjust the resolution of your images during the conversion process.
- **Real-time Comparison**: Instantly compare the original image with its WebP counterpart side-by-side.
- **Progress Feedback**: Track the status of the conversion with visual indicators, keeping you informed at all times.
- **Cross-Device Compatibility**: Enjoy seamless functionality across both desktop and mobile devices.

## Why WebP?

WebP is the future of web image formats, offering a range of benefits over traditional formats like JPEG and PNG:

- **Smaller File Sizes**: WebP compresses images 25-35% smaller than JPEG and 26% smaller than PNG without quality loss, leading to faster website loading times and reduced bandwidth usage.
- **Enhanced Image Quality**: Even at smaller file sizes, WebP maintains high image quality, allowing you to deliver sharper images without worrying about slow page load speeds.
- **Lossless and Lossy Compression**: WebP supports both lossless (perfect quality) and lossy (smaller file sizes) compression, giving you flexibility based on your needs.
- **Transparency Support**: WebP allows transparent images with significantly reduced file sizes compared to PNG, which is ideal for web graphics.
- **Wide Browser Support**: WebP is widely supported across all modern browsers (Chrome, Firefox, Safari, Edge, etc.), ensuring maximum compatibility.

## Why Choose WebPify?

- **Simple, Intuitive UI**: WebPify is designed with ease of use in mind. Whether you're an advanced user or a beginner, converting images to WebP is simple and quick.
- **High-Quality Conversion**: We prioritize the quality of your images, providing lossless and lossy conversion options to suit your needs.
- **Optimized for Speed**: With batch processing and fast conversion times, WebPify helps you streamline your image optimization workflow.

## Conversion counter (optional)

The page can show how many images WebPify has converted. It is off unless you set it up, and it only ever sends a number: no image, file name or visitor data.

The count lives in [Upstash Redis](https://upstash.com/), behind a small Cloudflare Worker in [`worker/`](worker/counter.js). The Upstash token stays in the Worker as a secret; the browser only calls the Worker's public URL. (Never put a Redis token in a `VITE_` variable: Vite builds those into the JavaScript every visitor downloads.)

1. Create an Upstash Redis database (free tier is fine) and copy its REST URL and token.
2. Deploy the Worker, with your site's address in `worker/wrangler.toml` (`ALLOWED_ORIGIN`):

   ```bash
   cd worker
   npx wrangler secret put UPSTASH_REDIS_REST_URL
   npx wrangler secret put UPSTASH_REDIS_REST_TOKEN
   npx wrangler deploy
   ```

3. In the site's `.env`, point the page at the Worker:

   ```bash
   VITE_COUNTER_ENDPOINT=https://webpify-counter.<your-account>.workers.dev/count
   ```

`GET /count` reads the total; `POST /count` adds one with Redis `INCR`, so two conversions at once are both counted. Only `ALLOWED_ORIGIN` may add to the count.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- WebP format developed by [Google](https://developers.google.com/speed/webp)
- Icons provided by [Lucide](https://lucide.dev/)

---

© 2025 Webdevs. All rights reserved.
