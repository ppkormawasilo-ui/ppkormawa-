import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Terima kasih! Pesan Anda telah dikirim. Kami akan menghubungi Anda segera.');
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hubungi Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Siap untuk pengalaman tak terlupakan di Desa Wisata Silungkang Oso? 
            Hubungi kami untuk informasi lebih lanjut atau reservasi.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Informasi Kontak</h3>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Alamat</h4>
                        <p className="text-muted-foreground">
                          Desa Silungkang Oso, Kecamatan Payakumbuh<br />
                          Sumatera Barat, Indonesia 26271
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Telepon</h4>
                        <p className="text-muted-foreground">
                          +62 812-3456-7890<br />
                          +62 821-9876-5432
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Email</h4>
                        <p className="text-muted-foreground">
                          info@silungkangoso.id<br />
                          reservation@silungkangoso.id
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Jam Operasional</h4>
                        <div className="text-muted-foreground space-y-1">
                          <p>Senin - Jumat: 08.00 - 17.00 WIB</p>
                          <p>Sabtu - Minggu: 07.00 - 18.00 WIB</p>
                          <p className="text-sm italic">*Aktivitas wisata tersedia 24 jam</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Social Media & Quick Actions */}
            <div>
              <h4 className="font-semibold mb-4">Aksi Cepat</h4>
              <div className="grid grid-cols-2 gap-4">
                <Button className="w-full" size="lg">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  <MapPin className="mr-2 h-4 w-4" />
                  Google Maps
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card>
              <CardHeader>
                <h3 className="text-2xl font-bold">Kirim Pesan</h3>
                <p className="text-muted-foreground">
                  Isi form di bawah ini dan kami akan menghubungi Anda dalam 24 jam.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nama Lengkap *</Label>
                      <Input 
                        id="name" 
                        placeholder="Masukkan nama lengkap"
                        required 
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">No. Telepon *</Label>
                      <Input 
                        id="phone" 
                        type="tel"
                        placeholder="08xxxxxxxxxx"
                        required 
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input 
                      id="email" 
                      type="email"
                      placeholder="nama@email.com"
                      required 
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="visitors">Jumlah Pengunjung</Label>
                      <Input 
                        id="visitors" 
                        type="number"
                        placeholder="Contoh: 5"
                        min="1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="date">Tanggal Kunjungan</Label>
                      <Input 
                        id="date" 
                        type="date"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subjek *</Label>
                    <Input 
                      id="subject" 
                      placeholder="Reservasi / Informasi / Keluhan"
                      required 
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Pesan *</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Sampaikan pertanyaan atau kebutuhan Anda..."
                      rows={5}
                      required 
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Kirim Pesan
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Dengan mengirim pesan ini, Anda menyetujui bahwa data pribadi Anda 
                    akan digunakan untuk keperluan komunikasi terkait layanan wisata kami.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Lokasi Kami</h3>
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h4 className="font-semibold mb-2">Peta Interaktif</h4>
                  <p className="text-muted-foreground mb-4">
                    Klik tombol di bawah untuk melihat lokasi kami di Google Maps
                  </p>
                  <Button>
                    Buka di Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="bg-primary/10 rounded-lg p-8 max-w-4xl mx-auto">
            <h4 className="font-bold mb-4">Tips Berkunjung</h4>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
              <div>
                <p className="mb-2">• Reservasi minimal 1 hari sebelumnya</p>
                <p className="mb-2">• Bawa pakaian hangat untuk aktivitas malam</p>
                <p>• Gunakan alas kaki yang nyaman untuk hiking</p>
              </div>
              <div>
                <p className="mb-2">• Bawa kamera untuk mengabadikan momen</p>
                <p className="mb-2">• Siapkan cash untuk membeli oleh-oleh</p>
                <p>• Hormati adat dan budaya setempat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}