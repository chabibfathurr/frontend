import { useAuth } from "@/context/AuthContext";
import { Mail, MapPin, Phone } from "lucide-react";
import { FC } from "react";
import bgFooter from "@/assets/bg-footer.png";
import logoImg from "@/assets/logo.png";

export const Footer: FC<{}> = () => {
  const renderFooter = () => {
    return (
      <div>
        <footer className="mt-auto">
          {/* Indonesian Landmarks Border */}
          <div className="w-full bg-gray-50 border-b-2 border-gray-300">
            <div
              className="h-56 bg-repeat-x bg-center"
              style={{
                backgroundImage: `url(${bgFooter})`,
                backgroundSize: "1380px 220px",
              }}
            />
          </div>

          {/* Footer Content */}
          <div className="bg-[#7B8CDE] text-white">
            <div className="container mx-auto px-6 py-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Section - Logo and Organization */}
                <div className="space-y-4">
                  <div className="flex flex-col items-left gap-4">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={logoImg} alt="KEMDIKBUD logo" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-yellow-300 font-bold text-lg leading-tight">
                        DIREKTORAT KURSUS DAN PELATIHAN
                        <br />
                        DIREKTORAT JENDERAL PENDIDIKAN VOKASI
                        <br />
                        KEMENDIKBUD
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Middle Section - Contact Info */}
                <div className="space-y-4">
                  <h3 className="text-yellow-300 font-bold text-xl mb-4">
                    HUBUNGI KAMI
                  </h3>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-yellow-300 font-semibold">SUREL</p>
                        <p className="text-white">ditbinsus@kemdikbud.go.id</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-yellow-300 font-semibold">
                          TELEPON / FAKS
                        </p>
                        <p className="text-white">(021) 5725041</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-yellow-300 font-semibold">ALAMAT</p>
                        <p className="text-white">
                          Gedung E Lantai 6 Komplek
                          <br />
                          Kemdikbud Jl. Jenderal Sudirman
                          <br />
                          Senayan 10270
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Section - Map */}
                <div className="space-y-4">
                  <h3 className="text-yellow-300 font-bold text-xl mb-4">
                    LOKASI
                  </h3>
                  <div className="bg-white rounded-lg overflow-hidden h-64">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2644374764!2d106.79934431476896!3d-6.227270995497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d45c1a5e5%3A0x3c8b2c4e8c8c8c8c!2sKementerian%20Pendidikan%20dan%20Kebudayaan!5e0!3m2!1sen!2sid!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Lokasi Kemdikbud"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="bg-[#6B7BCE] py-4">
              <div className="container mx-auto px-6">
                <p className="text-white text-center text-sm">
                  © 2020 Direktorat Kursus dan Pelatihan KEMDIKBUD RI
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  };

  return <>{renderFooter()}</>;
};
