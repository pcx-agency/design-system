import { ImageResponse } from "next/og";

import {
  fileGrounds,
  fileSize,
  fileViewBox,
  logoPath,
} from "../components/logo-files";

// The picture a shared link of any page shows: the mark with its clear space, on Deep Tech
// Purple, in the ink of that ground, as the logo files of the Files page draw it.
export const alt = "The mark of PCX on Deep Tech Purple";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ground = fileGrounds.find((entry) => entry.key === "deep-tech-purple");
if (ground === undefined) {
  throw new Error("The grounds of the brand hold no Deep Tech Purple.");
}

// The mark with its clear space takes half the width of the picture.
const drawnWidth = size.width / 2;

const PictureForSharing = function PictureForSharing() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: ground.code,
      }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={fileViewBox}
        width={drawnWidth}
        height={(drawnWidth * fileSize.height) / fileSize.width}>
        <path d={logoPath} fill={ground.ink.code} />
      </svg>
    </div>,
    size,
  );
};

export default PictureForSharing;
