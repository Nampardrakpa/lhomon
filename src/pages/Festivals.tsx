import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

interface Festival {
  id: string;
  title: string;
  location: string;
  typicalMonth: string;
  duration: string;
  description: string;
  significance: string;
  howToAttend: string;
  imageUrl: string;
  highlights: string[];
  bestViewingSpots: string[];
  relatedTours: string[];
}

const Festivals = () => {
  const festivals: Festival[] = [
    {
      id: 'paro-tsechu',
      title: 'Paro Tsechu',
      location: 'Paro Dzong, Paro',
      typicalMonth: 'March/April (Spring)',
      duration: '5 days',
      description: 'One of Bhutan\'s most spectacular religious festivals, featuring sacred Cham dances performed by monks in elaborate costumes and masks.',
      significance: 'This festival commemorates Guru Rinpoche (Padmasambhava), who brought Buddhism to Bhutan. The sacred dances represent the triumph of good over evil and are believed to cleanse the sins of those who witness them. The festival culminates with the unfurling of a giant thangka (religious scroll) called the Thongdrel, which is said to liberate all who see it.',
      howToAttend: 'No tickets required, but arrive early for the best viewing spots. Dress modestly and respectfully. Photography may be restricted during certain ceremonies.',
      imageUrl: '/src/assets/tour-cultural-bhutan.jpg',
      highlights: [
        'Sacred Cham dance performances',
        'Unfurling of the giant Thongdrel',
        'Blessing ceremonies',
        'Traditional music and costumes',
        'Local food stalls and market'
      ],
      bestViewingSpots: [
        'Main courtyard of Paro Dzong',
        'Upper galleries (arrive early)',
        'Traditional viewing areas for locals'
      ],
      relatedTours: [
        'Classical Bhutan — Paro to Thimphu',
        'Tiger\'s Nest & Mountain Trails'
      ]
    },
    {
      id: 'thimphu-tsechu',
      title: 'Thimphu Tsechu',
      location: 'Tashichho Dzong, Thimphu',
      typicalMonth: 'September/October (Autumn)',
      duration: '3 days',
      description: 'The capital\'s premier festival, drawing thousands of Bhutanese from across the kingdom. A vibrant celebration of faith, culture, and community.',
      significance: 'As the largest festival in Bhutan, Thimphu Tsechu represents the heart of Bhutanese culture. Families travel from remote villages to attend, creating a unique gathering of the entire nation. The festival serves as both a spiritual occasion and a social reunion, preserving ancient traditions while fostering national unity.',
      howToAttend: 'Open to all visitors. The festival grounds can be crowded, so plan to arrive early. Local tour operators can arrange special viewing positions and cultural context.',
      imageUrl: '/src/assets/hero-bhutan.jpg',
      highlights: [
        'Atsara (clown) performances',
        'Spectacular mask dances',
        'Royal family attendance',
        'Traditional Bhutanese attire display',
        'Folk dances and cultural performances'
      ],
      bestViewingSpots: [
        'Main festival ground at Tashichho Dzong',
        'Traditional seating areas',
        'Photography permitted areas'
      ],
      relatedTours: [
        'Classical Bhutan — Paro to Thimphu',
        'Punakha & Eastern Valley Highlights'
      ]
    },
    {
      id: 'punakha-drubchen',
      title: 'Punakha Drubchen & Tsechu',
      location: 'Punakha Dzong, Punakha',
      typicalMonth: 'February/March (Late Winter)',
      duration: '4 days',
      description: 'A unique festival combining historical reenactment with religious celebration, featuring the dramatic recreation of a 17th-century battle.',
      significance: 'This festival uniquely combines spiritual and historical elements, commemorating the victory of Bhutanese forces over Tibetan invaders in 1639. The Drubchen features a dramatic reenactment of the battle, while the Tsechu includes traditional religious dances. It represents the martial spirit and religious devotion that shaped Bhutan\'s national identity.',
      howToAttend: 'Best experienced with local guides who can explain the historical context. The festival attracts fewer tourists, offering a more authentic experience.',
      imageUrl: '/src/assets/tour-punakha-valley.jpg',
      highlights: [
        'Historical battle reenactment',
        'Traditional weapons display',
        'Pazaps (local militia) in traditional dress',
        'Religious masked dances',
        'Riverside dzong setting'
      ],
      bestViewingSpots: [
        'Punakha Dzong main courtyard',
        'Riverside viewing areas',
        'Traditional gallery seating'
      ],
      relatedTours: [
        'Punakha & Eastern Valley Highlights'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-hover text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bhutanese Festivals</h1>
          <p className="text-xl text-primary-foreground/90">
            Experience the spiritual heart of Bhutan through its sacred celebrations and cultural festivals
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <section className="mb-12 text-center">
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Bhutanese festivals, known as Tsechus, are the most vibrant expressions of the kingdom's spiritual and cultural heritage. 
            These sacred celebrations offer visitors a unique window into the soul of Bhutan, where ancient traditions come alive 
            through masked dances, colorful ceremonies, and community gatherings.
          </p>
        </section>

        {/* Festivals List */}
        <div className="space-y-12">
          {festivals.map((festival, index) => (
            <Card key={festival.id} className="card-elevated overflow-hidden">
              <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image */}
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={festival.imageUrl}
                    alt={festival.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <Badge className="bg-accent text-accent-foreground mb-2">
                      {festival.typicalMonth}
                    </Badge>
                    <h3 className="text-xl font-bold">{festival.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{festival.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{festival.duration}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{festival.description}</p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Cultural Significance</h4>
                      <p className="text-sm text-muted-foreground">{festival.significance}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Festival Highlights</h4>
                      <ul className="grid grid-cols-1 gap-1">
                        {festival.highlights.slice(0, 3).map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">How to Attend</h4>
                      <p className="text-sm text-muted-foreground">{festival.howToAttend}</p>
                    </div>

                    {festival.relatedTours.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-2">Related Tours</h4>
                        <div className="space-y-1">
                          {festival.relatedTours.map((tour, idx) => (
                            <Button key={idx} variant="outline" size="sm" className="mr-2 mb-1">
                              {tour}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Important Notes */}
        <section className="mt-16">
          <Card className="bg-accent/10 border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-accent" />
                Important Festival Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Festival Dates</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>Festival dates are based on the lunar calendar and change each year</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>Always verify exact dates before planning your visit</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>Book accommodations well in advance during festival seasons</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Respectful Participation</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>Dress modestly and remove hats during ceremonies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>Photography restrictions may apply during sacred dances</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>Maintain quiet and respectful behavior during religious ceremonies</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        <section className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">Experience Bhutan's Sacred Festivals</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join us for an authentic cultural immersion. Our local guides provide deep insights into the 
                spiritual significance and cultural context of these sacred celebrations.
              </p>
              <Button size="lg" asChild>
                <a href="/contact">Plan Your Festival Journey</a>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Festivals;