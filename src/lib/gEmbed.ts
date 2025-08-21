// This extracts the google drive file id from the known gDrive share link heads.
export function getDriveId(urlString: string) {
  // Link when uploading to shareX
  if (urlString.startsWith("https://drive.google.com/uc?id=")) {
    return urlString.slice(31);
  } else if (
    // Link when copied on google drive
    urlString.startsWith("https://drive.google.com/file/d/")
  ) {
    let shareUrl =
      "https://drive.google.com/file/d/1t0my1wlsoydCrG2oSoccdzRAQgmSvoYo/view?usp=drive_link";
    shareUrl = shareUrl.slice(32);
    shareUrl = shareUrl.slice(0, shareUrl.indexOf("/"));
    return shareUrl;
  }
  return "";
}
