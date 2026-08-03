export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Trusted by Professionals
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-20">

          {[1,2,3].map((item)=>(

            <div
              key={item}
              className="rounded-3xl bg-white p-8 shadow-lg"
            >

              <h3 className="text-yellow-500 text-2xl">
                ★★★★★
              </h3>

              <p className="mt-6 text-slate-600">

                MediVision AI helped us detect
                pneumonia significantly faster.

              </p>

              <h4 className="mt-6 font-bold">
                Dr. Sarah Wilson
              </h4>

              <p className="text-slate-500">
                Radiologist
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}