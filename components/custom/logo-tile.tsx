import Image from 'next/image'

export function LogoTile({ logo }: { logo: string }) {
  return (
    <span className="text-foreground bg-card flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border">
      {logo.endsWith('.png') ? (
        <Image
          src={logo}
          alt=""
          width={32}
          height={32}
          className="size-8 object-contain grayscale"
        />
      ) : (
        <span
          aria-hidden="true"
          className="size-[18px] bg-current [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]"
          style={{ maskImage: `url(${logo})` }}
        />
      )}
    </span>
  )
}
