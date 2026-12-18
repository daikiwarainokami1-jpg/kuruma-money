/* eslint-disable @next/next/no-img-element */

interface A8BannerItem {
  id: string;
  href: string;
  imgSrc: string;
  width: number;
  height: number;
  pixelSrc: string;
}

const A8_BANNERS: A8BannerItem[] = [
  {
    id: "a8-banner-1",
    href: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+2Z6SY+1WP2+6H729",
    imgSrc:
      "https://www25.a8.net/svt/bgt?aid=261215658005&wid=001&eno=01&mid=s00000008903001088000&mc=1",
    width: 100,
    height: 60,
    pixelSrc: "https://www10.a8.net/0.gif?a8mat=4BIRAI+2Z6SY+1WP2+6H729",
  },
  {
    id: "a8-banner-2",
    href: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+2DR76+50+2HU3GX",
    imgSrc:
      "https://www20.a8.net/svt/bgt?aid=261215658004&wid=001&eno=01&mid=s00000000018015089000&mc=1",
    width: 234,
    height: 60,
    pixelSrc: "https://www19.a8.net/0.gif?a8mat=4BIRAI+2DR76+50+2HU3GX",
  },
  {
    id: "a8-banner-3",
    href: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+13AMPE+4WSG+5ZMCH",
    imgSrc:
      "https://www28.a8.net/svt/bgt?aid=261215658066&wid=001&eno=01&mid=s00000022912001006000&mc=1",
    width: 300,
    height: 250,
    pixelSrc: "https://www19.a8.net/0.gif?a8mat=4BIRAI+13AMPE+4WSG+5ZMCH",
  },
  {
    id: "a8-banner-4",
    href: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+1PBO36+2PS+1HNDBL",
    imgSrc:
      "https://www29.a8.net/svt/bgt?aid=261215658103&wid=001&eno=01&mid=s00000000352009011000&mc=1",
    width: 468,
    height: 60,
    pixelSrc: "https://www11.a8.net/0.gif?a8mat=4BIRAI+1PBO36+2PS+1HNDBL",
  },
];

export function A8BannerStrip() {
  return (
    <aside
      aria-label="スポンサーリンク"
      className="mx-auto mt-12 max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          PR・スポンサーリンク
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
          {A8_BANNERS.map((banner) => (
            <div key={banner.id} className="inline-flex max-w-full items-center justify-center">
              <a
                href={banner.href}
                rel="nofollow noopener noreferrer sponsored"
                target="_blank"
                className="inline-block max-w-full"
              >
                <img
                  src={banner.imgSrc}
                  width={banner.width}
                  height={banner.height}
                  alt=""
                  loading="lazy"
                  className="block h-auto max-w-full rounded"
                />
              </a>
              <img
                src={banner.pixelSrc}
                width={1}
                height={1}
                alt=""
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
