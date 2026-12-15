import { logoFile } from "@pcx.agency/design-system/logo";
import { ImageResponse } from "next/og";

import {
  kitFiles,
  kitSvgFile,
  drawKitFile,
  pictureHeight,
} from "../../../components/kit-files";
import { KitPicture } from "../../../components/kit-picture";
import {
  fileRoom,
  fileSize,
  fileViewBox,
  logoFiles,
  logoPath,
  pictureSize,
  svgFile,
} from "../../../components/logo-files";

// Every file of the logo and every brand file is made when the website is built, from the
// construction of the mark.
export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = function generateStaticParams() {
  return [...logoFiles, ...kitFiles].map((file) => ({ file: file.name }));
};

type Context = { params: Promise<{ file: string }> };

// A file is saved under its own name, never opened in the tab.
const headersFor = function headersFor(name: string, type: string) {
  return {
    "Content-Type": type,
    "Content-Disposition": `attachment; filename="${name}"`,
  };
};

export const GET = async function GET(_request: Request, { params }: Context) {
  const { file: name } = await params;
  const kitFile = kitFiles.find((entry) => entry.name === name);
  if (kitFile) {
    const drawing = drawKitFile(kitFile.file, kitFile.ground);
    if (kitFile.kind === "brand-svg") {
      return new Response(kitSvgFile(drawing), {
        headers: headersFor(name, "image/svg+xml"),
      });
    }
    const size = {
      width: kitFile.width,
      height: pictureHeight(kitFile.file, kitFile.width),
    };
    const picture = new ImageResponse(
      <KitPicture drawing={drawing} size={size} />,
      size,
    );
    return new Response(picture.body, {
      headers: headersFor(name, "image/png"),
    });
  }
  const file = logoFiles.find((entry) => entry.name === name);
  if (!file) {
    return new Response("No such file.", { status: 404 });
  }
  if (file.kind === "mark") {
    return new Response(logoFile(), {
      headers: headersFor(name, "image/svg+xml"),
    });
  }
  if (file.kind === "svg") {
    return new Response(svgFile(file.ground), {
      headers: headersFor(name, "image/svg+xml"),
    });
  }
  const size = pictureSize(file.scale);
  const picture = new ImageResponse(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={fileViewBox}
      width={size.width}
      height={size.height}>
      <rect
        x={-fileRoom}
        y={-fileRoom}
        width={fileSize.width}
        height={fileSize.height}
        fill={file.ground.code}
      />
      <path d={logoPath} fill={file.ground.ink.code} />
    </svg>,
    size,
  );
  return new Response(picture.body, {
    headers: headersFor(name, "image/png"),
  });
};
