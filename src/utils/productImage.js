import hddDrive from "../assets/hdd-drive.svg";
import nvmeDrive from "../assets/nvme-drive.svg";
import portableDrive from "../assets/portable-drive.svg";

const productImages = {
  "asset:hdd": hddDrive,
  "asset:nvme": nvmeDrive,
  "asset:portable": portableDrive,
};

export function getProductImage(image) {
  return productImages[image] || image || hddDrive;
}

export function isValidProductImage(image) {
  if (Object.hasOwn(productImages, image)) return true;
  try {
    const url = new URL(image);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
