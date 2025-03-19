import Image from 'next/image'

export const NatGeoLogo: React.FC = () => {
  return (
    <div className="col-span-full row-start-1 row-end-2 ml-4 mt-3 h-[40px] w-[137px] md:col-start-1 md:col-end-4 md:row-start-11 md:row-end-12 md:my-auto">
      <Image
        src="/images/natgeo-logo-alternate.svg"
        alt="NatGeo Logo"
        width={137}
        height={40}
      />
    </div>
  )
}
