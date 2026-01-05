import { MenuItem, GalleryItem, StaffMember } from './types';

export const menuItems: MenuItem[] = [
  {
    id: 's1',
    name: 'Tartar de Res Wagyu',
    description: 'Wagyu A5 cortado a mano, emulsión de trufa, alcaparras, brioche tostado.',
    price: 28,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwSgtewRUvvMSD59Y0rScOd1YZESMXJEQ8twpbHVylzA1H-QSqVDcz208PcI08ZN0mFZfEL9S3kTSXG7aN384hmhbWPMemefm0aVlGcYu7M6IfB4fnXxDZbRPOplqkzFYW20zAFanbGPcDpoqm5xzqoIKx-WGAv8bUEIsH1lJlYXkc1xjj1t1rupkXf96xvmd1OTDVJzaJkDA8MFopKUocRFvfA5-QCfF0n0yMmuFrYEofRvMf1dqwGaNjxDs7O718k1z_dwl-dQ',
    tags: ['GF'],
    category: 'starters'
  },
  {
    id: 's2',
    name: 'Vieiras a la Plancha',
    description: 'Puré de coliflor, panceta crujiente, espuma de mantequilla de limón, micro vegetales.',
    price: 24,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNlL3-_rMgnjt4yyEcdKFZEDn6Hd6y-uiyohrqMz6hozGlJAbSpVQgkNHNbsi_REmnU7bjpZ2nxHWesgV_TUK_qA-cDgbsuS3ZXpflvfU9bW-OfNVE9CTwh0GtSR5GRsle-ui72fBgoVw8vLgwhkREGCtFmmsBKiR297G4Zrq9gRk8-ymwCPgQEdkRaIXVG4mscHUPfBugt2rBSORY0a1J1yi1QSZQUtKkHZqfUpMMMixnN-8eyn0sJ8IBdayQ6BL32mv8JiU0QQ',
    tags: ['GF'],
    category: 'starters'
  },
  {
    id: 'm1',
    name: 'Risotto de la Casa',
    description: 'Azafrán, queso parmesano añejo 24 meses, hongos silvestres, acabado con hoja de oro.',
    price: 34,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBKBSueQs3WX2Ci6db3ZdnoAVk8Jo321GWWcmQS32KYUJir7howyEbvFXE-BjConuATxc0Ft8tq8qlvzUhkO-EKoGI5Mp2QX6XFBQ_0f86DouWxt3Rf6aqo7z_EyldHJwWKERSXZuBmcZJASDbT0OyvfvCKDR6JuycS9ukgL38biw9QfFK4Os1IWI8NCLpMOAmUYkD73epY_reYbHsDyqfJsmPWEYpjCPIeXcmL_CfHymk2lxk84EpxlrHwrfOAE3J2b5TlBvsvw',
    tags: ['V', 'GF'],
    category: 'mains'
  },
  {
    id: 'm2',
    name: 'Salmón del Atlántico',
    description: 'Piel crujiente, espárragos, salsa de crema de eneldo, papas cambray aplastadas.',
    price: 36,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDs0a3EMXQmy2eTBBQT_KTB-oGX7XjmFUP6fgWU4-vMXfliKl_C4gwo52wyaSiNu_ycG03zeuWVmmlRrDu6vi5vUsMAl3Zzb5ZwxnalvRnSJShIJfKLRABs-Ah6TT3iJ0oTUkhZN7c4k4kt1MfUX3sAoTDBE_SP_VXtSU5ejqT2I1T6mrnLuTKpXvKiy1ZUe9WD9K-iL2E32Ft8z-uuTEau3LlIEMZYoeZeOS-0TcSwXRapDQY-kMglInDNmujidNNHb7eZ25sGfA',
    tags: ['GF'],
    category: 'mains'
  },
  {
    id: 'd1',
    name: 'Fondant de Chocolate',
    description: 'Pastel de chocolate fundido, helado de vainilla, coulis de frutos rojos.',
    price: 16,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-_Bf2WYmoplsSyPz7hkZKAxvYAlWKRvW2sWLN8qynNUJORQsI0t0K60CprumI5LJEsbU2ibaMd-xk9JFZUcxXDiYFpeMOCf9rSSxP_OAhiydRV4sHZ3y0NxZGSJMyRPU-ldJdVB-KsGZtkgZ98xX4vNCTo9KL3d_vYQ-ddDE-6diqjN1F_6D1zcd3y4sxbv7-baeK38Bez_eMrDYWydYi7Gr33BH9IlaVaTCmWhwFbkksHUzgvYt2V2gtbO8P3BS_GYXGr1VEPw',
    tags: [],
    category: 'desserts'
  },
  {
    id: 'd2',
    name: 'Tarta de Limón y Merengue',
    description: 'Cuajada de limón, merengue tostado, base de masa de mantequilla.',
    price: 14,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1oadcllFjFQEER4rTNGpRveUnIYOKfYqdlQw5DpLYQTQFp4_QMzA5KOdXOPAa3ZQxZ1cv173DkDatDebXG49Qy56OXRPFUMXdRE-6VeaW4m_3MZRq606JKv_rfE2O58-z1WwnWFFzygAiGoz8OinA5_2imliEI4BKbuEZ9oByXTxpRWtqRyNs3ZuNpryWFXj2tdpZxQapXuRwfn6xS0DqlBUPllD7SatkonGK_t5TWRJMuCxuPo8sEQH9Dl8vwk5RIDAeBgbNxQ',
    tags: [],
    category: 'desserts'
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Old Fashioned Ahumado',
    description: 'Bourbon infusionado con humo de nogal y un toque de ralladura de naranja.',
    category: 'cocktails',
    size: 'portrait',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_wqS6egLqjrOnDSj9mY3UJDbzSEgOiCfZWddlMS5136mB_tWEy3_Okqi8qBEhaX0VxkpN3vuAVCTkbI__rvTm11jeq1119JIdA2jObI3LErEo1iAAVMyP8lwj3qxS_BzzoIzNi_tcr8tV1fGguuxXKYRE35ilJtHk0nCkzJI3GoV7zyxhJ44GC4-QuoeuRDEBehcvvuApTaFgNhn_Jxk5UpYkIqzZwqU2N_W9dzVGmmtefCv56nF2AozzeL9i4V-cK7n7TW1uA'
  },
  {
    id: 'g2',
    title: 'El Salón Principal',
    description: 'Asientos íntimos diseñados para la conversación y la conexión.',
    category: 'ambiance',
    size: 'landscape',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC09es-A-DLpdoJzcRQe6Tmio-dFlFvR3sMBxBXXYY0OEJzMZyxOvDDZVshriekwIrqZtOajVQyriNIuSATFAnoy1FILbfND3_t__7_7-PQCzoBuEfsrxik0CQMykKcr7RK3QaaHMz6lpsgQefPiJaXqvsqLMBvt0_oKi2x97ZL_izg4bBHJ5bfMdmoTyLOcJpEDF6r5tb6nOAbZnJqUqzI1JQ7OSdWoL_lv_sSiHkRYlcL6mCAL51pr6bw4TuHEjr8GfVA_KvrmQ'
  },
  {
    id: 'g3',
    title: 'Ribeye Wagyu A5',
    description: 'Servido con puré de papas trufado y reducción de vino tinto.',
    category: 'food',
    size: 'tall',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAl3g9ZvB-sKqUPfbCdqxaF-xn8lhDhI7X6vRJl3_Wey4VZ85jVHcHYYbTWau9S2g5gYftR6M8CFBNJyStivtLyzn6dcTGjpQgu_eN-ZZxcrMc1iTjNL18lM-cy5EhUwUwd3kws79bgfNQa3_noYW8rg5rUjOlAEjHfYhG0-cOMCGlcTLuo5cWPS8SfGtsKe1lM80PeC-2ggak-O7cLFfPUg9WBqEV9xNhW4Jold71yLH-ilds1WEHnxVj6O3ouKt2rsV3GxI7sbw'
  },
  {
    id: 'g4',
    title: 'Trufa de Medianoche',
    description: 'Ganache de chocolate oscuro con corazón de coulis de frambuesa.',
    category: 'food',
    size: 'square',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwY_SWqkdMhn3hjmROPZGttP5BvRs10enC_ZkX7ifICVojL0pwh4QVdH1uPPPM27SBczLdpnfnAaZbEhzeBIwzCmCQ91t-_cx4RyY9Hn-PRMiKxuvDFOhGFwVfibE2Z2gNO_ItLXGzM7OrnWlYibg7DHnfhk5eFY_-0A2OFBP5Eo1_3-cgzxrIiLAc7Y4QtoOCQZNi4EBLkQOYGotzk4CJqIrgfgWsYfCQWXCH8nxz4Lfflzia8a5ZQ02omKuAsWftAHWhqB7ENw'
  },
  {
    id: 'g5',
    title: 'Emplatado Perfecto',
    description: 'Nuestros chefs tratan cada plato como un lienzo.',
    category: 'behind-scenes',
    size: 'landscape',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVdd2w0wCFpotrRi-wLE-mqe2MgS2-tfmZfoOv4FDoyqj_-9vzWEKeeqjLC9zem86IhTe-qE83kx9sp8xUeZDiOTtu7wt93mExZliKld6WvotI-jy77OJH0uh4be1fKTHilIN4a33_njFRyHtLsf_LFfEMN_sOzqop4B6SXG0wlz-GDGg0h4pycU7ho05dQRCYDxdI8Koz7gkpYXbMWhBWe7ZFCJ3paocftc9_2BcliV0vaigA_VPLX3rbnYJKjo86Yn9r1vCheA'
  }
];

export const staff: StaffMember[] = [
  {
    name: "Antoine R.",
    role: "Chef Ejecutivo",
    description: "Con más de 20 años de experiencia en cocinas con estrellas Michelin en toda Europa.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbgiTCrFvK8aUipt8tlSh1hbMvQFqEl3V4RTP0NHSEN-tS1CFXHjkt7yyDG3_10gKMccxxWW4Eof26io6Nfz3dObigRk9Ghby6MXuDlohJviVmYW1glR6_V8zojSRU_YW1QfXdG9gmyYVlAyivlbBCoxCjmyYnmWeuqC2TMtGfxR-7e4KRquU1bLqUKCEXEzM8ONsVyq7zcjuLI8zWXeoqdfQq6nDPHonHgLJaJsEsZhD0fTtP7RXAwGAewvK_ewAbHjkHMBoNOQ"
  },
  {
    name: "Sarah J.",
    role: "Jefa de Pastelería",
    description: "Aportando dulzura y un toque artístico a cada postre que crea.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHslx0jhBH-o5j1iDuMmbDzUMpdcmO1c6D0OJ5EMihH03yVqV3xvsWL6iobm4fx_flKjMGWiz9d6rxJx7-EFpmerctshBQa_qwKMTeGOnp-dSVIZ-DsdciUoLvqaZXi8jUJdTbKzKJq2Pi1u3GgIn3SeeOdFUfAhQdTGk1FZm6elJlqeW0wNyQimQUjsCNh-XHfTFMbYqM4rtM49XUpB9Hec0aZqFkO_POeJnXQNBVrsZG89Kyb7HgZpdZ6s2wnt5NjUxWSnAR0Q"
  },
  {
    name: "Marcus L.",
    role: "Sommelier Principal",
    description: "Seleccionando una carta de vinos de clase mundial para maridar perfectamente con nuestros menús de temporada.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAamlIjEkQ4Ddso5qD03QQoTjcFB14uOxE86qDc9Yx6ZnFrYaRZ_L5BYheKziUEK4zgTwBDZ_qbeE96ub0hFxfwwI8UuuwzSw_iiYnabFHTWTGwUOXggvlL8MDx3ovejRiYbY0NjnhlWy30dVgLZ6QAYh3walG3g4APCZhfbt9l2ViosAne77cpRclgLOtjiS5CX5KI6JyxkKTRIEHBHYjrsXE01gh9F38tLJ5tyY57POATsA9Pa-7GGSSEAA49UrhMDQy0KL-gwg"
  }
];