import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

interface GalleryImage {
  id: string;
  src: string;
  title: string;
  location: string;
  description: string;
}

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  // Sample gallery data
  const galleryImages: GalleryImage[] = [
    {
      id: '1',
      src: '/src/assets/buddha-dordenma.jpg',
      title: "Buddha Dordenma",
      location: 'Thimphu, Bhutan',
      description:
       'The Buddha Dordenma statue is made of solid bronze and gilded with gold paint, including all of the 125,000 smaller Buddha statues that have been placed within the large statue; 100,000 statues of which are 8-inches-tall and 25,000 statues of which are 12 inches tall.',
    },
    {
      id: '2',
      src: '/src/assets/tashichho_dzong.jpg',
      title: 'Traditional Bhutanese Architecture',
      location: 'Thimphu, Bhutan',
      description:
        'Tashichho Dzong (fortress), or commonly known as Thimphu Dzong, is an impressive structure situated in the northern part of Thimphu city.',
    },
    {
      id: '3',
      src: '/src/assets/tour-tigers-nest.jpg',
      title: "Mountain Trail to Tiger's Nest",
      location: 'Paro Valley, Bhutan',
      description:
        "The scenic hiking trail leading to the famous Tiger's Nest monastery through pine forests.",
    },
    {
      id: '4',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '5',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '6',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '7',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '8',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '9',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '10',
      src: '/src/assets/hero-bhutan.jpg',
      title: "Tiger's Nest Monastery at Sunset",
      location: 'Paro, Bhutan',
      description:
        'The iconic Taktsang Monastery perched dramatically on a cliff face, captured during golden hour.',
    },
    {
      id: '11',
      src: '/src/assets/hero-bhutan.jpg',
      title: "Tiger's Nest Monastery at Sunset",
      location: 'Paro, Bhutan',
      description:
        'The iconic Taktsang Monastery perched dramatically on a cliff face, captured during golden hour.',
    },
    {
      id: '12',
      src: '/src/assets/tour-cultural-bhutan.jpg',
      title: 'Traditional Bhutanese Architecture',
      location: 'Thimphu, Bhutan',
      description:
        'Beautiful example of traditional Bhutanese architecture with intricate woodwork and vibrant colors.',
    },
    {
      id: '13',
      src: '/src/assets/tour-tigers-nest.jpg',
      title: "Mountain Trail to Tiger's Nest",
      location: 'Paro Valley, Bhutan',
      description:
        "The scenic hiking trail leading to the famous Tiger's Nest monastery through pine forests.",
    },
    {
      id: '14',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '15',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '16',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '17',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '18',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '19',
      src: '/src/assets/tour-punakha-valley.jpg',
      title: 'Punakha Dzong Riverside',
      location: 'Punakha, Bhutan',
      description:
        'The majestic Punakha Dzong situated at the confluence of two rivers in the fertile Punakha valley.',
    },
    {
      id: '20',
      src: '/src/assets/hero-bhutan.jpg',
      title: "Tiger's Nest Monastery at Sunset",
      location: 'Paro, Bhutan',
      description:
        'The iconic Taktsang Monastery perched dramatically on a cliff face, captured during golden hour.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-hover text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bhutan Gallery</h1>
          <p className="text-xl text-primary-foreground/90">
            Discover the beauty of Bhutan through our curated collection of photographs
          </p>
        </div>
      </section>

      {/* Mosaic Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative cursor-pointer break-inside-avoid"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-auto rounded-lg shadow-md hover:opacity-90 transition"
                loading="lazy"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-black/50 text-white p-2 rounded opacity-0 hover:opacity-100 transition">
                <h3 className="text-sm font-semibold">{image.title}</h3>
                <p className="text-xs">{image.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog
        open={selectedImage !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedImage(null);
        }}
      >
        <DialogContent className="max-w-5xl w-full p-0">
          {selectedImage && (
            <>
              <DialogHeader className="p-6 pb-0">
                <DialogTitle className="text-xl">{selectedImage.title}</DialogTitle>
              </DialogHeader>

              <div className="px-6">
                <div className="relative">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    className="max-h-[90vh] max-w-full mx-auto rounded-lg object-contain"
                  />
                </div>

                <div className="py-6 space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Location</h4>
                      <p className="text-muted-foreground">{selectedImage.location}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Photographer</h4>
                      <p className="text-muted-foreground">{selectedImage.photographer}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-muted-foreground">{selectedImage.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImage.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Gallery;
