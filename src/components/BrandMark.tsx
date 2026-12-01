import Image from "next/image";

interface BrandMarkProps {
  size?: number;
  tone?: "dark" | "light";
}

  export function BrandMark({ size = 42, tone = "dark" }: BrandMarkProps) {
    const src =
      tone === "light" ? "/brand/dss-mark-light.png" : "/brand/dss-mark-dark.png";

    return (
        <Image
      src={src}
        alt="DualSpark Studio DSS monogram"
        width={size}
        height={size}
      priority
    style = {{
      width: size,
        height: size,
          objectFit: "contain",
            flexShrink: 0,
      }
  }
    />
  );
}
