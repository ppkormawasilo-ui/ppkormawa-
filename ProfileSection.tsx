import { useState } from 'react';
import { MapPin, Users, Mountain, Award, Clock, TreePine } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProfileSection() {
  const [language, setLanguage] = useState('IND');

  const villageFacts = [
    {
      icon: MapPin,
      label: language === 'IND' ? 'Lokasi' : 'Location',
      value: 'Kota Sawahlunto',
      detail: language === 'IND' ? 'Sumatera Barat' : 'West Sumatra'
    },
    {
      icon: Mountain,
      label: language === 'IND' ? 'Ketinggian' : 'Altitude',
      value: '650 mdpl',
      detail: language === 'IND' ? 'Di atas permukaan laut' : 'Above sea level'
    },
    {
      icon: TreePine,
      label: language === 'IND' ? 'Luas Wilayah' : 'Area',
      value: '24.5 km²',
      detail: language === 'IND' ? 'Luas total desa' : 'Total village area'
    },
    {
      icon: Users,
      label: language === 'IND' ? 'Penduduk' : 'Population',
      value: '2,847 jiwa',
      detail: language === 'IND' ? '650 kepala keluarga' : '650 households'
    }
  ];

  const culturalHighlights = [
    {
      title: language === 'IND' ? 'Songket Silungkang' : 'Silungkang Songket',
      description: language === 'IND' 
        ? 'Kain tenun tradisional dengan motif emas yang menjadi kebanggaan Minangkabau'
        : 'Traditional woven fabric with golden motifs that is the pride of Minangkabau',
      icon: '🏺'
    },
    {
      title: language === 'IND' ? 'Talempong Botuang' : 'Talempong Botuang',
      description: language === 'IND' 
        ? 'Alat musik tradisional yang dimainkan dalam upacara adat dan festival'
        : 'Traditional musical instrument played in traditional ceremonies and festivals',
      icon: '🎵'
    },
    {
      title: language === 'IND' ? 'Arsitektur Rumah Gadang' : 'Rumah Gadang Architecture',
      description: language === 'IND' 
        ? 'Rumah tradisional Minangkabau dengan atap berbentuk tanduk kerbau'
        : 'Traditional Minangkabau house with buffalo horn-shaped roof',
      icon: '🏠'
    }
  ];

  return (
    <section id="profile" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 rounded-full px-4 py-2 mb-4">
            <Award className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent font-body">
              {language === 'IND' ? 'Profil Lengkap' : 'Complete Profile'}
            </span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            {language === 'IND' ? 'Mengenal Desa Wisata Silungkang Oso' : 'Getting to Know Silungkang Oso Tourism Village'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-body leading-relaxed">
            {language === 'IND' 
              ? 'Sebuah permata tersembunyi di Kota Sawahlunto yang menawarkan keindahan alam, kearifan lokal, dan pengalaman autentik kehidupan masyarakat Minangkabau.'
              : 'A hidden gem in Sawahlunto City offering natural beauty, local wisdom, and authentic experiences of Minangkabau community life.'
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-primary mb-6">
              {language === 'IND' 
                ? 'Desa dengan Warisan Sejarah dan Budaya yang Kaya'
                : 'Village with Rich Historical and Cultural Heritage'
              }
            </h3>
            
            <div className="space-y-6 mb-8">
              <p className="text-muted-foreground font-body leading-relaxed">
                {language === 'IND' 
                  ? 'Desa Wisata Silungkang Oso terletak di kaki pegunungan Kota Sawahlunto, Sumatera Barat. Desa ini dikenal dengan keindahan alamnya yang masih asri, tradisi budaya Minangkabau yang kental, dan keramahan penduduk lokalnya yang legendaris.'
                  : 'Silungkang Oso Tourism Village is located at the foothills of Sawahlunto City, West Sumatra. This village is known for its pristine natural beauty, rich Minangkabau cultural traditions, and legendary local hospitality.'
                }
              </p>
              
              <div className="bg-accent/5 border-l-4 border-accent p-4 rounded-r-lg">
                <h4 className="font-semibold text-accent mb-2 font-body">
                  {language === 'IND' ? 'Sejarah Pemberontakan Silungkang 1927' : 'History of Silungkang Rebellion 1927'}
                </h4>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {language === 'IND' 
                    ? 'Silungkang memiliki sejarah heroik sebagai salah satu pusat perlawanan terhadap penjajahan Belanda. Pemberontakan Silungkang tahun 1927 menjadi bagian penting dari sejarah perjuangan kemerdekaan Indonesia, dipimpin oleh tokoh-tokoh lokal yang berani melawan penindasan kolonial.'
                    : 'Silungkang has a heroic history as one of the centers of resistance against Dutch colonialism. The Silungkang Rebellion of 1927 became an important part of Indonesia\'s independence struggle history, led by local figures who bravely fought against colonial oppression.'
                  }
                </p>
              </div>
              
              <p className="text-muted-foreground font-body leading-relaxed">
                {language === 'IND' 
                  ? 'Sejak tahun 2019, desa ini telah mengembangkan sektor pariwisata berbasis masyarakat dengan tetap menjaga kelestarian alam dan budaya lokal. Berbagai atraksi wisata alam, budaya, dan kuliner tersedia untuk memberikan pengalaman yang tak terlupakan bagi setiap pengunjung.'
                  : 'Since 2019, this village has developed community-based tourism while preserving nature and local culture. Various natural, cultural, and culinary tourist attractions are available to provide unforgettable experiences for every visitor.'
                }
              </p>
            </div>

            {/* Village Facts Grid */}
            <div className="grid grid-cols-2 gap-4">
              {villageFacts.map((fact, index) => {
                const IconComponent = fact.icon;
                return (
                  <Card key={index} className="border-0 bg-secondary/30">
                    <CardContent className="p-4 text-center">
                      <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-1 font-body text-sm">{fact.label}</h4>
                      <div className="text-lg font-bold text-primary font-heading">{fact.value}</div>
                      <p className="text-xs text-muted-foreground font-body">{fact.detail}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Images Mosaic */}
          <div className="grid grid-cols-12 grid-rows-8 gap-4 h-[500px]">
            <div className="col-span-7 row-span-5 rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1720481688666-e3da0817e3ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZG9uZXNpYW4lMjB2aWxsYWdlJTIwaG91c2V8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Rumah Tradisional Minangkabau"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="col-span-5 row-span-3 rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0cyUyMHdlYXZpbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Kerajinan Tenun Songket"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="col-span-5 row-span-5 rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1699102603938-b83d4f9d70c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZmllbGRzJTIwdGVycmFjZXMlMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Sawah Terasering"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="col-span-7 row-span-3 rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1613653739328-e86ebd77c9c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBmb29kfGVufDF8fHx8MTc1NjU1NjU5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Kuliner Tradisional"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>

        {/* Cultural Highlights */}
        <div className="mb-16">
          <h3 className="font-heading text-2xl font-bold text-center text-primary mb-8">
            {language === 'IND' ? 'Sorotan Budaya Lokal' : 'Local Cultural Highlights'}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {culturalHighlights.map((highlight, index) => (
              <Card key={index} className="text-center border-0 bg-gradient-to-b from-accent/5 to-accent/10 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">{highlight.icon}</div>
                  <h4 className="font-heading text-lg font-semibold text-primary mb-3">
                    {highlight.title}
                  </h4>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">
                    {highlight.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Vision Mission */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-0 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-8">
              <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-primary mb-4">
                {language === 'IND' ? 'Visi Kami' : 'Our Vision'}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {language === 'IND' 
                  ? 'Menjadi destinasi wisata desa terdepan di Sumatera Barat yang berkelanjutan, dengan tetap melestarikan budaya lokal dan memberdayakan masyarakat setempat untuk kesejahteraan bersama.'
                  : 'To become the leading sustainable village tourism destination in West Sumatra, while preserving local culture and empowering the local community for collective welfare.'
                }
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-accent/5 to-accent/10">
            <CardContent className="p-8">
              <div className="bg-accent/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <TreePine className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-heading text-xl font-bold text-accent mb-4">
                {language === 'IND' ? 'Misi Kami' : 'Our Mission'}
              </h3>
              <ul className="space-y-2 text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                  <span>{language === 'IND' ? 'Mengembangkan pariwisata berbasis masyarakat' : 'Develop community-based tourism'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                  <span>{language === 'IND' ? 'Melestarikan budaya dan tradisi Minangkabau' : 'Preserve Minangkabau culture and traditions'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                  <span>{language === 'IND' ? 'Memberikan pengalaman autentik kepada wisatawan' : 'Provide authentic experiences to tourists'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                  <span>{language === 'IND' ? 'Meningkatkan kesejahteraan masyarakat lokal' : 'Improve local community welfare'}</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}