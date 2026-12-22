export interface ChapterBroll {
  videoUrl: string;
  posterUrl: string;
  title: string;
  titleEn: string;
  learningTakeaway: string;
  learningTakeawayEn: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface ChapterMediaItem {
  chapterId: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  imageCaptionEn: string;
  imageCredit: string;
  imageLicense: string;
  imageSourceUrl: string;
  broll?: ChapterBroll;
}

export const FEATURED_HOME_BROLL_IDS = ['f1-9', 'f2-12', 'f3-9'] as const;

export const CHAPTER_MEDIA: Record<string, ChapterMediaItem> = {
  "f1-1": {
    "chapterId": "f1-1",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Different_types_of_graduated_cylinder-_10ml%2C_25ml%2C_50ml_and_100_ml_graduated_cylinder.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "imageAlt": "Silinder penyukat pelbagai saiz di makmal sains untuk menyukat isi padu cecair.",
    "imageCaption": "Silinder penyukat menyukat isi padu cecair dalam unit ml atau cm3. Mata mesti separas dengan meniskus bawah supaya bacaan tepat tanpa ralat paralaks.",
    "imageCaptionEn": "Graduated cylinders measure liquid volume in ml or cm3. Keep eyes level with the bottom of the meniscus to avoid parallax error.",
    "imageCredit": "Praphai Donphaimueang",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Different_types_of_graduated_cylinder-_10ml,_25ml,_50ml_and_100_ml_graduated_cylinder.jpg"
  },
  "f1-2": {
    "chapterId": "f1-2",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Plant_cell_structure-en.svg/960px-Plant_cell_structure-en.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Gambar rajah struktur sel tumbuhan termasuk dinding sel, kloroplas dan vakuol.",
    "imageCaption": "Sel tumbuhan mempunyai dinding sel untuk sokongan tetap, vakuol besar di tengah dan kloroplas hijau untuk menjalankan fotosintesis.",
    "imageCaptionEn": "Plant cells have a rigid cell wall for support, a large central vacuole, and green chloroplasts for photosynthesis.",
    "imageCredit": "LadyofHats",
    "imageLicense": "Public domain",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Plant_cell_structure-en.svg"
  },
  "f1-3": {
    "chapterId": "f1-3",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Tomato_leaf_stomate_1-color.jpg/960px-Tomato_leaf_stomate_1-color.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Mikrograf stoma pada epidermis daun tumbuhan yang mengawal pertukaran gas dan transpirasi.",
    "imageCaption": "Liang stoma pada daun dikawal oleh sel pengawal. Pada waktu panas, stoma menutup untuk mengekalkan homeostasis air dalam tumbuhan.",
    "imageCaptionEn": "Stomata on leaves are controlled by guard cells. In hot conditions, stomata close to maintain water homeostasis in plants.",
    "imageCredit": "Photohound",
    "imageLicense": "Public domain",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Tomato_leaf_stomate_1-color.jpg"
  },
  "f1-4": {
    "chapterId": "f1-4",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Hibiscus_Brilliant.jpg/960px-Hibiscus_Brilliant.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Bunga raya (Hibiscus) menunjukkan anter berdebunga dan stigma untuk pembiakan tumbuhan.",
    "imageCaption": "Bunga ialah organ pembiakan tumbuhan berbunga. Anter menghasilkan butir debunga manakala stigma menerima debunga semasa pendebungaan.",
    "imageCaptionEn": "The flower is the reproductive organ of flowering plants. Anthers produce pollen grains while the stigma receives them during pollination.",
    "imageCredit": "Andy / Andrew Fogg from near Cambridge, UK",
    "imageLicense": "CC BY 2.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Hibiscus_Brilliant.jpg"
  },
  "f1-5": {
    "chapterId": "f1-5",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Bromine_vial_in_acrylic_cube.jpg/960px-Bromine_vial_in_acrylic_cube.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Sampel bromin dalam kiub akrilik yang menunjukkan perubahan keadaan jirim cecair dan gas.",
    "imageCaption": "Jirim wujud dalam tiga keadaan: pepejal, cecair dan gas. Dalam cecair dan gas, zarah bergerak bebas dan meresap memenuhi ruang.",
    "imageCaptionEn": "Matter exists in solid, liquid, and gas states. In liquids and gases, particles move freely and diffuse to fill space.",
    "imageCredit": "Alchemist-hp ( pse-mendelejew.de )",
    "imageLicense": "CC BY-SA 3.0 de",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Bromine_vial_in_acrylic_cube.jpg"
  },
  "f1-6": {
    "chapterId": "f1-6",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Copper%28II%29-sulfate-pentahydrate-xtal-1985-Cu-coord-3D-bs-17.png/960px-Copper%28II%29-sulfate-pentahydrate-xtal-1985-Cu-coord-3D-bs-17.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Struktur hablur biru kuprum(II) sulfat sebagai contoh sebatian kimia.",
    "imageCaption": "Unsur boleh bergabung secara kimia membentuk sebatian baharu seperti kuprum(II) sulfat yang mempunyai sifat berbeza daripada unsur asalnya.",
    "imageCaptionEn": "Elements combine chemically to form compounds such as copper(II) sulfate with properties different from the original elements.",
    "imageCredit": "Ben Mills",
    "imageLicense": "Public domain",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Copper(II)-sulfate-pentahydrate-xtal-1985-Cu-coord-3D-bs-17.png"
  },
  "f1-7": {
    "chapterId": "f1-7",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/LA2_Skultuna_kontorsljusstake.jpg/960px-LA2_Skultuna_kontorsljusstake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Nyalaan lilin yang membakar dengan kehadiran gas oksigen di dalam udara.",
    "imageCaption": "Pembakaran memerlukan tiga syarat serentak (segi tiga api): bahan api, haba dan oksigen daripada udara.",
    "imageCaptionEn": "Combustion requires three conditions together (fire triangle): fuel, heat, and oxygen from the air.",
    "imageCredit": "LA2",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:LA2_Skultuna_kontorsljusstake.jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/306_ISS-TechDevelopment/306_ISS-TechDevelopment~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/306_ISS-TechDevelopment/306_ISS-TechDevelopment~thumb.jpg",
      "title": "Pembakaran Api dalam Mikrograviti (Oksigen & Haba)",
      "titleEn": "Candle Flame Combustion in Microgravity",
      "learningTakeaway": "Dalam mikrograviti angkasa, eksperimen nyalaan dan teknologi menunjukkan bagaimana udara dan pembakaran bergantung pada perolakan serta bekalan oksigen.",
      "learningTakeawayEn": "In microgravity, combustion and tech tests show how flame shape and burning depend on oxygen supply and convection.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/306_ISS-TechDevelopment"
    }
  },
  "f1-8": {
    "chapterId": "f1-8",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Light_spectrum_on_a_wall_caused_by_sunlight_going_through_prism_and_then_through_handmade_glass.jpg/960px-Light_spectrum_on_a_wall_caused_by_sunlight_going_through_prism_and_then_through_handmade_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Spektrum tujuh warna pelangi terbentuk apabila cahaya putih melalui prisma kaca.",
    "imageCaption": "Cahaya putih tersebar menjadi tujuh warna (Merah hingga Ungu) melalui prisma kerana setiap warna membias pada kelajuan berbeza.",
    "imageCaptionEn": "White light disperses into seven colours (Red to Violet) through a glass prism because each wavelength refracts at a different speed.",
    "imageCredit": "Pittigrilli",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Light_spectrum_on_a_wall_caused_by_sunlight_going_through_prism_and_then_through_handmade_glass.jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/ksc_080805_mro_smrekar6/ksc_080805_mro_smrekar6~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/ksc_080805_mro_smrekar6/ksc_080805_mro_smrekar6~thumb.jpg",
      "title": "Spektrum & Pembiasan Cahaya",
      "titleEn": "Light Spectrum and Optics",
      "learningTakeaway": "Klip optik NASA ini menunjukkan penggunaan cahaya, kanta dan spektrum untuk mengkaji permukaan planet.",
      "learningTakeawayEn": "This NASA optics clip demonstrates how light dispersion and spectra help scientists study planetary surfaces.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/ksc_080805_mro_smrekar6"
    }
  },
  "f1-9": {
    "chapterId": "f1-9",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "imageAlt": "Keratan rentas struktur dalaman Bumi menunjukkan kerak, mantel, teras luar dan teras dalam.",
    "imageCaption": "Bumi terdiri daripada lapisan kerak, mantel, teras luar dan teras dalam serta sistem atmosfera, hidrosfera, biosfera dan geosfera.",
    "imageCaptionEn": "Earth consists of crust, mantle, outer core, and inner core alongside atmosphere, hydrosphere, biosphere, and geosphere.",
    "imageCredit": "CharlesC",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Earth_cutaway.png",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GSFC_20130516_OSIRIS-REx_m10793_Overview/GSFC_20130516_OSIRIS-REx_m10793_Overview~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GSFC_20130516_OSIRIS-REx_m10793_Overview/GSFC_20130516_OSIRIS-REx_m10793_Overview~thumb.jpg",
      "title": "Bumi & Atmosfera dari Angkasa (NASA)",
      "titleEn": "Earth and Atmosphere from Space (NASA)",
      "learningTakeaway": "Pemandangan Bumi dan atmosfera dari angkasa membantu pelajar membayangkan lapisan atmosfera serta perlindungan geobencana.",
      "learningTakeawayEn": "Viewing Earth and its atmosphere from space illustrates atmospheric layers and planetary protection.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GSFC_20130516_OSIRIS-REx_m10793_Overview"
    }
  },
  "f2-1": {
    "chapterId": "f2-1",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Blue_Linckia_Starfish.JPG/960px-Blue_Linckia_Starfish.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Tapak sulaiman biru (Blue Linckia) di terumbu karang sebagai contoh biodiversiti marin.",
    "imageCaption": "Biodiversiti merujuk kepelbagaian organisma di Bumi. Haiwan bertulang belakang (vertebrata) dan tanpa tulang belakang (invertebrata) saling melengkapi.",
    "imageCaptionEn": "Biodiversity refers to the variety of organisms on Earth, spanning vertebrates and invertebrates like this sea star.",
    "imageCredit": "Richard Ling &lt;wikipedia@rling.com&gt;",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Blue_Linckia_Starfish.JPG",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GSFC_20170112_EarthEx2_m12482/GSFC_20170112_EarthEx2_m12482~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GSFC_20170112_EarthEx2_m12482/GSFC_20170112_EarthEx2_m12482~thumb.jpg",
      "title": "Biodiversiti Laut & Terumbu Karang dari Satelit",
      "titleEn": "Coral Reef Biodiversity from Space",
      "learningTakeaway": "Klip NASA Earth Expedition menunjukkan kepelbagaian hidupan marin dan ekosistem terumbu karang yang perlu dipelihara.",
      "learningTakeawayEn": "This NASA Earth Expedition clip highlights rich marine biodiversity and coral reef habitats that need conservation.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GSFC_20170112_EarthEx2_m12482"
    }
  },
  "f2-2": {
    "chapterId": "f2-2",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Sonneratia_alba_-_Manado_%282%29.JPG/960px-Sonneratia_alba_-_Manado_%282%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Pokok bakau (Sonneratia alba) dengan akar pernafasan di ekosistem paya bakau.",
    "imageCaption": "Hutan bakau ialah ekosistem penting yang menstabilkan pesisir pantai dan menjadi habitat rantai makanan daripada pengeluar hingga pengguna.",
    "imageCaptionEn": "Mangrove forests form vital ecosystems that stabilize coastlines and support complete food chains from producers to consumers.",
    "imageCredit": "Ariefrahman",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Sonneratia_alba_-_Manado_(2).JPG"
  },
  "f2-3": {
    "chapterId": "f2-3",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Healthy_food_promotes_wellness.jpg/960px-Healthy_food_promotes_wellness.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Hidangan makanan seimbang dengan buah-buahan dan sayur-sayuran segar.",
    "imageCaption": "Gizi seimbang membekalkan semua 7 kelas makanan (karbohidrat, protein, lemak, vitamin, mineral, pelawas, air) mengikut keperluan umur dan aktiviti.",
    "imageCaptionEn": "A balanced diet provides all 7 food classes in the right proportions based on age, body size, and daily activity.",
    "imageCredit": "Temitope1985",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Healthy_food_promotes_wellness.jpg"
  },
  "f2-4": {
    "chapterId": "f2-4",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Blausen_0909_WhiteBloodCells.png/960px-Blausen_0909_WhiteBloodCells.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Sel darah putih (leukosit) yang bertindak sebagai sistem pertahanan badan menentang patogen.",
    "imageCaption": "Sel darah putih memusnahkan bakteria melalui fagositosis serta menghasilkan antibodi sebagai barisan pertahanan ketiga badan.",
    "imageCaptionEn": "White blood cells destroy pathogens via phagocytosis and produce antibodies as the body third line of defence.",
    "imageCredit": "BruceBlaus . When using this image in external sources it can be cited a",
    "imageLicense": "CC BY 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Blausen_0909_WhiteBloodCells.png"
  },
  "f2-5": {
    "chapterId": "f2-5",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Sand_filter.jpg/960px-Sand_filter.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Tangki penapisan pasir dalam proses pembersihan dan rawatan bekalan air.",
    "imageCaption": "Penurasan menggunakan lapisan pasir dan kerikil menyingkirkan bendasing terampai sebelum air dirawat dengan klorin dan fluorida.",
    "imageCaptionEn": "Sand and gravel filtration removes suspended solid impurities before water is disinfected with chlorine and fluoridated.",
    "imageCredit": "Alain Manceau",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Sand_filter.jpg"
  },
  "f2-6": {
    "chapterId": "f2-6",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Lackmus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "imageAlt": "Kertas litmus bertukar warna apabila diuji dengan larutan asid dan alkali.",
    "imageCaption": "Asid menukarkan kertas litmus biru kepada merah (pH < 7), manakala alkali menukarkan kertas litmus merah kepada biru (pH > 7).",
    "imageCaptionEn": "Acids turn blue litmus paper red (pH < 7), while alkalis turn red litmus paper blue (pH > 7).",
    "imageCredit": "User:BXXXD",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Lackmus.jpg"
  },
  "f2-7": {
    "chapterId": "f2-7",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Electromagnet-with-9V-battery.jpg/960px-Electromagnet-with-9V-battery.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Elektromagnet ringkas daripada bateri 9V, wayar kuprum bertebat dan paku besi.",
    "imageCaption": "Arus elektrik yang mengalir melalui gegelung dawai menghasilkan medan magnet sementara (elektromagnet) yang mampu menarik bahan magnet.",
    "imageCaptionEn": "Electric current flowing through a coil creates a temporary magnetic field (electromagnet) capable of attracting magnetic metals.",
    "imageCredit": "MikeRun",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Electromagnet-with-9V-battery.jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/311_ScienceCasts-observing-lightning-ISS/311_ScienceCasts-observing-lightning-ISS~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/311_ScienceCasts-observing-lightning-ISS/311_ScienceCasts-observing-lightning-ISS~thumb.jpg",
      "title": "Kilat & Nyahcas Elektrik di Atmosfera Bumi",
      "titleEn": "Lightning Electrical Discharge from Space",
      "learningTakeaway": "Kilat dilihat dari ISS ialah nyahcas elektrostatik gergasi antara awan bercas, membuktikan kesan cas elektrik semula jadi.",
      "learningTakeawayEn": "Lightning seen from the ISS is a massive electrostatic discharge between charged clouds.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/311_ScienceCasts-observing-lightning-ISS"
    }
  },
  "f2-8": {
    "chapterId": "f2-8",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Palanca-ejemplo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "imageAlt": "Model tuas mudah menunjukkan titik fulkrum, beban dan daya.",
    "imageCaption": "Tuas memudahkan kerja harian. Apabila jarak daya dari fulkrum lebih jauh daripada jarak beban, daya yang diperlukan menjadi lebih kecil.",
    "imageCaptionEn": "Levers make work easier. Increasing the perpendicular distance of effort from the fulcrum reduces the effort force needed.",
    "imageCredit": "CR at Spanish Wikipedia",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Palanca-ejemplo.jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GRC-2014-CM-0137.7/GRC-2014-CM-0137.7~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GRC-2014-CM-0137.7/GRC-2014-CM-0137.7~thumb.jpg",
      "title": "Daya dan Gerakan dalam Mikrograviti",
      "titleEn": "Force and Motion in Microgravity",
      "learningTakeaway": "Klip fizik mikrograviti NASA membandingkan gerakan objek apabila kesan geseran dan graviti berubah.",
      "learningTakeawayEn": "This NASA microgravity physics clip demonstrates force and motion when gravity effects are minimized.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GRC-2014-CM-0137.7"
    }
  },
  "f2-9": {
    "chapterId": "f2-9",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Passivhaus_thermogram_gedaemmt_ungedaemmt.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "imageAlt": "Imej termogram inframerah rumah yang menunjukkan kawasan kehilangan haba dan penebatan.",
    "imageCaption": "Warna terang pada kamera inframerah menandakan kehilangan haba tinggi secara konduksi dan sinaran, manakala penebat mengurangkan pemindahan haba.",
    "imageCaptionEn": "Bright regions in a thermogram indicate higher heat loss by conduction and radiation; good insulators reduce heat transfer.",
    "imageCredit": "Passivhaus Institut",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Passivhaus_thermogram_gedaemmt_ungedaemmt.png",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GSFC_20111030_LDCM_m10859_TIRS_TVAC1/GSFC_20111030_LDCM_m10859_TIRS_TVAC1~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GSFC_20111030_LDCM_m10859_TIRS_TVAC1/GSFC_20111030_LDCM_m10859_TIRS_TVAC1~thumb.jpg",
      "title": "Pengesanan Haba & Sinaran Inframerah",
      "titleEn": "Thermal Infrared Radiation",
      "learningTakeaway": "Warna terang pada kamera inframerah menandakan kehilangan haba tinggi secara konduksi dan sinaran, manakala penebat mengurangkan pemindahan haba.",
      "learningTakeawayEn": "Bright regions in a thermogram indicate higher heat loss by conduction and radiation; good insulators reduce heat transfer.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GSFC_20111030_LDCM_m10859_TIRS_TVAC1"
    }
  },
  "f2-10": {
    "chapterId": "f2-10",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b2/TuningFork659Hz.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "imageAlt": "Tala bunyi (tuning fork) berfrekuensi 659 Hz yang bergetar menghasilkan gelombang bunyi.",
    "imageCaption": "Bunyi terhasil daripada objek yang bergetar. Frekuensi getaran tinggi menghasilkan bunyi lebih langsing (nada tinggi).",
    "imageCaptionEn": "Sound is produced by vibrating objects. Higher vibration frequency produces a higher pitch sound.",
    "imageCredit": "No machine-readable author provided. Flapdragon assumed (based on copyri",
    "imageLicense": "Public domain",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:TuningFork659Hz.jpg"
  },
  "f2-11": {
    "chapterId": "f2-11",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/M31-Andromede-16-09-2023-Hamois.jpg/960px-M31-Andromede-16-09-2023-Hamois.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Galaksi Andromeda (M31) yang merupakan galaksi berpilin terdekat dengan Bima Sakti.",
    "imageCaption": "Bima Sakti dan Galaksi Andromeda ialah galaksi berpilin yang mengandungi berbilion bintang, gas dan debu dalam alam semesta.",
    "imageCaptionEn": "Both the Milky Way and Andromeda are spiral galaxies containing billions of stars, gas, and dust.",
    "imageCredit": "Lviatour",
    "imageLicense": "CC BY-SA 2.5",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:M31-Andromede-16-09-2023-Hamois.jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GSFC_20080520_HST_m10223_COS/GSFC_20080520_HST_m10223_COS~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GSFC_20080520_HST_m10223_COS/GSFC_20080520_HST_m10223_COS~thumb.jpg",
      "title": "Zum Galaksi dalam Alam Semesta (NASA Hubble)",
      "titleEn": "Galaxy Zoom in the Universe (NASA Hubble)",
      "learningTakeaway": "Simulasi Teleskop Hubble menunjukkan kedudukan bintang dan galaksi jauh dalam alam semesta yang luas.",
      "learningTakeawayEn": "This NASA Hubble visualization illustrates deep-space galaxies and stellar distribution.",
      "credit": "NASA / Hubble (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GSFC_20080520_HST_m10223_COS"
    }
  },
  "f2-12": {
    "chapterId": "f2-12",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Solar_System_True_Color_EN.png/960px-Solar_System_True_Color_EN.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Perbandingan saiz planet dan bulan utama dalam Sistem Suria.",
    "imageCaption": "Lapan planet mengelilingi Matahari mengikut orbit elips masing-masing: Utarid, Zuhrah, Bumi, Marikh, Musytari, Zuhal, Uranus dan Neptun.",
    "imageCaptionEn": "Eight planets orbit the Sun in elliptical paths: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.",
    "imageCredit": "Omarius257",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Solar_System_True_Color_EN.png",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GSFC_20170912_Cassini_m12709_CIRS_Long/GSFC_20170912_Cassini_m12709_CIRS_Long~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GSFC_20170912_Cassini_m12709_CIRS_Long/GSFC_20170912_Cassini_m12709_CIRS_Long~thumb.jpg",
      "title": "Planet Zuhal & Gelangnya dalam Sistem Suria",
      "titleEn": "Saturn and Its Rings in Orbit",
      "learningTakeaway": "Cerapan kapal angkasa Cassini ke atas Zuhal menunjukkan suhu atmosfera dan gelang planet gergasi Sistem Suria.",
      "learningTakeawayEn": "NASA Cassini observations of Saturn reveal atmospheric temperatures and the iconic ring system.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GSFC_20170912_Cassini_m12709_CIRS_Long"
    }
  },
  "f2-13": {
    "chapterId": "f2-13",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Comet_Hale-Bopp_1995O1.jpg/960px-Comet_Hale-Bopp_1995O1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Komet Hale-Bopp dengan ekor bercahaya di langit malam.",
    "imageCaption": "Apabila komet menghampiri Matahari, aisnya memejalwap menghasilkan koma dan ekor panjang yang sentiasa menjauhi Matahari akibat angin suria.",
    "imageCaptionEn": "As a comet nears the Sun, ice sublimates to form a glowing coma and tail pointing away from the Sun due to solar wind.",
    "imageCredit": "E. Kolmhofer, H. Raab; Johannes-Kepler-Observatory, Linz, Austria ( http",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Comet_Hale-Bopp_1995O1.jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GSFC_20200227_M13565_Nightingale/GSFC_20200227_M13565_Nightingale~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GSFC_20200227_M13565_Nightingale/GSFC_20200227_M13565_Nightingale~thumb.jpg",
      "title": "Putaran Asteroid di Sistem Suria",
      "titleEn": "Asteroid Rotation in the Solar System",
      "learningTakeaway": "Animasi asteroid NASA menunjukkan jasad berbatu yang berputar dan mengorbit Matahari di antara Marikh dan Musytari.",
      "learningTakeawayEn": "This NASA asteroid clip shows a rocky minor planet rotating along its solar orbit.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GSFC_20200227_M13565_Nightingale"
    }
  },
  "f3-1": {
    "chapterId": "f3-1",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Human_eye_with_blood_vessels.jpg/960px-Human_eye_with_blood_vessels.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Anak mata (pupil) dan iris mata manusia yang mengawal jumlah cahaya masuk.",
    "imageCaption": "Mata ialah organ deria penglihatan. Iris mengawal saiz anak mata secara tindakan luar kawal mengikut keamatan cahaya.",
    "imageCaptionEn": "The eye is our sensory organ for sight. The iris reflexively adjusts pupil size according to light intensity.",
    "imageCredit": "ROTFLOLEB",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Human_eye_with_blood_vessels.jpg"
  },
  "f3-2": {
    "chapterId": "f3-2",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Alveolus_diagram.svg/960px-Alveolus_diagram.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Rajah struktur alveolus paru-paru dan jaringan kapilari darah untuk pertukaran gas.",
    "imageCaption": "Alveolus mempunyai dinding setebal satu sel, permukaan lembap dan jaringan kapilari luas untuk mempercepat resapan oksigen ke darah.",
    "imageCaptionEn": "Alveoli have one-cell-thick moist walls and dense capillary networks to maximize oxygen diffusion into blood.",
    "imageCredit": "LadyofHats",
    "imageLicense": "Public domain",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Alveolus_diagram.svg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/jsc2025m000002_How_Do_Astronauts_Exercise_in_Space_250106-MP4/jsc2025m000002_How_Do_Astronauts_Exercise_in_Space_250106-MP4~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/jsc2025m000002_How_Do_Astronauts_Exercise_in_Space_250106-MP4/jsc2025m000002_How_Do_Astronauts_Exercise_in_Space_250106-MP4~thumb.jpg",
      "title": "Respirasi & Senaman Angkasawan di Stesen Angkasa",
      "titleEn": "Astronaut Respiration and Exercise in Space",
      "learningTakeaway": "Angkasawan bersenam di ISS memerlukan kadar pernafasan dan pengambilan oksigen lebih tinggi untuk respirasi sel otot.",
      "learningTakeawayEn": "Astronauts exercising on the ISS require higher breathing rates to supply oxygen for muscle cellular respiration.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/jsc2025m000002_How_Do_Astronauts_Exercise_in_Space_250106-MP4"
    }
  },
  "f3-3": {
    "chapterId": "f3-3",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Blausen_0761_RedBloodCells.png/960px-Blausen_0761_RedBloodCells.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Sel darah merah berbentuk cakera dwicekung yang mengangkut oksigen dalam darah.",
    "imageCaption": "Sel darah merah tiada nukleus dan berbentuk cakera dwicekung supaya luas permukaan lebih besar untuk mengangkut hemoglobin dan oksigen.",
    "imageCaptionEn": "Red blood cells lack a nucleus and have a biconcave disc shape to maximize surface area for oxygen transport via haemoglobin.",
    "imageCredit": "BruceBlaus . When using this image in external sources it can be cited a",
    "imageLicense": "CC BY 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Blausen_0761_RedBloodCells.png"
  },
  "f3-4": {
    "chapterId": "f3-4",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/CSIRO_ScienceImage_2893_Crystalised_magnesium.jpg/960px-CSIRO_ScienceImage_2893_Crystalised_magnesium.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Hablur logam magnesium tulen sebelum tindak balas pengoksidaan.",
    "imageCaption": "Logam seperti magnesium lebih reaktif berbanding besi dan kuprum dalam Siri Kereaktifan Logam apabila bertindak balas dengan oksigen.",
    "imageCaptionEn": "Metals like magnesium sit higher than iron and copper in the Metal Reactivity Series when reacting with oxygen.",
    "imageCredit": "Mark Fergus, CSIRO",
    "imageLicense": "CC BY 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_2893_Crystalised_magnesium.jpg"
  },
  "f3-5": {
    "chapterId": "f3-5",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Thermite_mix.jpg/960px-Thermite_mix.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Tindak balas termit yang membebaskan tenaga haba tinggi (tindak balas eksotermik).",
    "imageCaption": "Tindak balas eksotermik membebaskan haba ke persekitaran sehingga suhu naik, manakala tindak balas endotermik menyerap haba.",
    "imageCaptionEn": "Exothermic reactions release heat to the surroundings (temperature rises), whereas endothermic reactions absorb heat.",
    "imageCredit": "Schuyler S. ( Unununium272 )",
    "imageLicense": "CC BY-SA 2.5",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Thermite_mix.jpg"
  },
  "f3-6": {
    "chapterId": "f3-6",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Electrical_substation_transformer%2C_Love_Lane%2C_Liverpool.JPG/960px-Electrical_substation_transformer%2C_Love_Lane%2C_Liverpool.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Transformer injak turun di pencawang elektrik untuk mengagihkan tenaga ke pengguna.",
    "imageCaption": "Transformer menaikkan voltan di stesen jana kuasa untuk mengurangkan kehilangan haba dalam kabel grid, lalu menurunkannya kepada 240 V di rumah.",
    "imageCaptionEn": "Transformers step up voltage for grid transmission to reduce heat loss, then step it down to 240 V for homes.",
    "imageCredit": "Rept0n1x",
    "imageLicense": "CC BY-SA 3.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Electrical_substation_transformer,_Love_Lane,_Liverpool.JPG"
  },
  "f3-7": {
    "chapterId": "f3-7",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Windmills_D1-D4_%28Thornton_Bank%29.jpg/960px-Windmills_D1-D4_%28Thornton_Bank%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Turbin angin luar pesisir yang menukarkan tenaga kinetik angin kepada tenaga elektrik.",
    "imageCaption": "Menurut Prinsip Keabadian Tenaga, tenaga tidak boleh dicipta atau dimusnahkan tetapi berubah bentuk daripada kinetik kepada elektrik.",
    "imageCaptionEn": "By the Principle of Conservation of Energy, energy cannot be created or destroyed, only converted between forms.",
    "imageCredit": "Hans Hillewaert",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Windmills_D1-D4_(Thornton_Bank).jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/KSC-20230605-VP-CDC01-0001-SpaceX_CRS_28_Live_Launch_Coverage_720p-3331683/KSC-20230605-VP-CDC01-0001-SpaceX_CRS_28_Live_Launch_Coverage_720p-3331683~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/KSC-20230605-VP-CDC01-0001-SpaceX_CRS_28_Live_Launch_Coverage_720p-3331683/KSC-20230605-VP-CDC01-0001-SpaceX_CRS_28_Live_Launch_Coverage_720p-3331683~thumb.jpg",
      "title": "Penukaran Tenaga Suria & Kinetik di Angkasa",
      "titleEn": "Solar and Kinetic Energy Conversion",
      "learningTakeaway": "Pelancaran roket mempamerkan penukaran tenaga kimia bahan api kepada tenaga kinetik dan tenaga keupayaan graviti yang amat besar.",
      "learningTakeawayEn": "A rocket launch dramatically converts chemical energy into massive kinetic and gravitational potential energy.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/KSC-20230605-VP-CDC01-0001-SpaceX_CRS_28_Live_Launch_Coverage_720p-3331683"
    }
  },
  "f3-8": {
    "chapterId": "f3-8",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/CTRwilsonCloudChamberCavendishLab2013-08-29-17-09-40.jpg/960px-CTRwilsonCloudChamberCavendishLab2013-08-29-17-09-40.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Jejak zarah radioaktif alfa dan beta yang kelihatan di dalam kebuk awan.",
    "imageCaption": "Sinaran mengion seperti zarah alfa (tebal pendek) dan zarah beta (halus panjang) meninggalkan jejak berbeza di dalam kebuk awan.",
    "imageCaptionEn": "Ionizing radiation such as alpha (thick short tracks) and beta particles (thin longer tracks) leave distinct trails in a cloud chamber.",
    "imageCredit": "Rolf Kickuth",
    "imageLicense": "CC BY-SA 4.0",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:CTRwilsonCloudChamberCavendishLab2013-08-29-17-09-40.jpg"
  },
  "f3-9": {
    "chapterId": "f3-9",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/X_Class_Solar_Flare_Sends_%E2%80%98Shockwaves%E2%80%99_on_The_Sun_%286819094556%29.jpg/960px-X_Class_Solar_Flare_Sends_%E2%80%98Shockwaves%E2%80%99_on_The_Sun_%286819094556%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Nyala suria kelas-X yang meletus dari permukaan Matahari dirakam oleh NASA SDO.",
    "imageCaption": "Nyala suria dan lentingan jisim korona menghasilkan angin suria yang berinteraksi dengan magnetosfera Bumi lalu membentuk aurora dan gangguan telekomunikasi.",
    "imageCaptionEn": "Solar flares and coronal mass ejections send solar wind toward Earth magnetosphere, triggering auroras and radio blackouts.",
    "imageCredit": "NASA Goddard Space Flight Center from Greenbelt, MD, USA",
    "imageLicense": "Public domain",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:X_Class_Solar_Flare_Sends_%E2%80%98Shockwaves%E2%80%99_on_The_Sun_(6819094556).jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/GSFC_20160426_SDO_m12224_SolarFlare_4K/GSFC_20160426_SDO_m12224_SolarFlare_4K~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/GSFC_20160426_SDO_m12224_SolarFlare_4K/GSFC_20160426_SDO_m12224_SolarFlare_4K~thumb.jpg",
      "title": "Nyala Suria & Cuaca Angkasa Lepas",
      "titleEn": "Solar Flare and Space Weather",
      "learningTakeaway": "Rakaman NASA SDO ini memaparkan nyala suria sebenar yang memancarkan zarah bercas ke angkasa lepas.",
      "learningTakeawayEn": "This NASA SDO footage captures real solar flares ejecting charged particles into space.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/GSFC_20160426_SDO_m12224_SolarFlare_4K"
    }
  },
  "f3-10": {
    "chapterId": "f3-10",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg/960px-The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imageAlt": "Stesen Angkasa Antarabangsa (ISS) mengorbit Bumi sebagai aplikasi teknologi penerokaan angkasa.",
    "imageCaption": "Satelit, roket pelancar dan stesen angkasa seperti ISS membolehkan penyelidikan mikrograviti, ramalan cuaca dan sistem GPS global.",
    "imageCaptionEn": "Satellites, launch vehicles, and the ISS enable microgravity research, weather monitoring, and global GPS navigation.",
    "imageCredit": "NASA",
    "imageLicense": "Public domain",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg",
    "broll": {
      "videoUrl": "https://images-assets.nasa.gov/video/A1Launch/A1Launch~mobile.mp4",
      "posterUrl": "https://images-assets.nasa.gov/video/A1Launch/A1Launch~thumb.jpg",
      "title": "Pelancaran Roket Penerokaan Angkasa Lepas",
      "titleEn": "Rocket Launch for Space Exploration",
      "learningTakeaway": "Pelancaran roket penerokaan angkasa lepas NASA menunjukkan perkembangan teknologi roket moden melepasi atmosfera Bumi.",
      "learningTakeawayEn": "NASA rocket launch footage shows modern space launch technology overcoming Earth gravity.",
      "credit": "NASA (Domain Awam)",
      "license": "Public Domain (NASA)",
      "sourceUrl": "https://images.nasa.gov/details/A1Launch"
    }
  }
};

export function getChapterMedia(chapterId: string): ChapterMediaItem | undefined {
  return CHAPTER_MEDIA[chapterId];
}
