
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Beer, Hop, Wheat, Calendar, MapPin, Wine, Menu, X, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScroll } from '@/hooks/use-scroll';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BeerRecommendationTool } from '@/components/beer-recommendation-tool';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"


import placeholderImages from '@/lib/placeholder-images.json';

const { placeholderImages: images } = placeholderImages;

const beers = [
  {
    name: 'Sabiá IPA',
    style: 'American IPA',
    description: 'Uma IPA robusta com amargor presente e aromas cítricos e florais de lúpulos americanos.',
    tastingNotes: 'Maracujá, pinho e um final seco e refrescante.',
    abv: '6.8%',
    image: images.find(img => img.id === 'beer-ipa')!,
  },
  {
    name: 'Lobo Guará Stout',
    style: 'Oatmeal Stout',
    description: 'Cerveja escura e cremosa com notas de café, chocolate amargo e um toque de aveia para corpo aveludado.',
    tastingNotes: 'Café torrado, cacau, e um leve adocicado de malte.',
    abv: '5.5%',
    image: images.find(img => img.id === 'beer-stout')!,
  },
  {
    name: 'Capivara Pilsner',
    style: 'German Pilsner',
    description: 'Leve, dourada e cristalina. Uma pilsner clássica com o equilíbrio perfeito entre o malte e o amargor do lúpulo nobre.',
    tastingNotes: 'Grãos, pão fresco e um final floral e picante.',
    abv: '4.9%',
    image: images.find(img => img.id === 'beer-pilsner')!,
  },
   {
    name: 'Tamanduá Amber',
    style: 'Amber Ale',
    description: 'Uma ale de cor âmbar com notas de caramelo e um leve toque de lúpulo, equilibrada e fácil de beber.',
    tastingNotes: 'Caramelo, toffee e um final suave.',
    abv: '5.2%',
    image: images.find(img => img.id === 'beer-amber')!,
  }
];

const events = [
  {
    title: 'Festival da Cerveja Artesanal',
    date: '15 de Agosto, 2024',
    location: 'Belo Horizonte, MG',
    description: 'Estaremos presentes no maior festival de cerveja de Minas! Venha provar nossos lançamentos.',
    image: images.find(img => img.id === 'event-festival')!,
  },
  {
    title: 'Harmonização na Cervejaria',
    date: '28 de Agosto, 2024',
    location: 'Nossa Fábrica',
    description: 'Uma noite especial com queijos e cervejas Mineiro Cerveja, guiada pelo nosso mestre-cervejeiro.',
    image: images.find(img => img.id === 'event-tasting')!,
  },
];


const Header = () => {
  const scrolled = useScroll(10);
  const navLinks = [
    { href: '#products', label: 'Nossas Cervejas' },
    { href: '#about', label: 'Nossa História' },
    { href: '#recommendations', label: 'Recomendador' },
    { href: '#events', label: 'Eventos' },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/95 shadow-md backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex-1 flex justify-start">
            <Link href="/" className={cn("flex items-center gap-2 font-headline text-xl font-bold transition-colors", !scrolled && "text-white")}>
                <Beer className="h-7 w-7 text-primary" />
                <span>Mineiro Cerveja</span>
            </Link>
        </div>

        <nav className="hidden md:flex flex-1 justify-center items-center gap-8 text-sm font-medium">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className={cn("transition-colors hover:text-primary", scrolled ? "text-foreground/80" : "text-white/90 hover:text-white")}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1 flex justify-end items-center gap-2">
            <Button variant="ghost" size="icon" className={cn("hidden md:inline-flex hover:bg-white/10", !scrolled && "text-white")}>
                <Search className="h-5 w-5" />
                <span className="sr-only">Buscar</span>
            </Button>
            <Button variant="ghost" size="icon" className={cn("hidden md:inline-flex hover:bg-white/10", !scrolled && "text-white")}>
                <User className="h-5 w-5" />
                <span className="sr-only">Perfil</span>
            </Button>
            
            <div className="md:hidden">
                <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className={cn("hover:bg-white/10", !scrolled && "text-white")}>
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Abrir menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px]">
                    <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between border-b pb-4">
                        <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold">
                        <Beer className="h-6 w-6 text-primary" />
                        <span>Mineiro Cerveja</span>
                        </Link>
                        <SheetClose asChild>
                            <Button variant="ghost" size="icon">
                                <X className="h-4 w-4" />
                                <span className="sr-only">Fechar</span>
                            </Button>
                        </SheetClose>
                    </div>
                    <nav className="flex flex-col gap-4 mt-8">
                        {navLinks.map(link => (
                        <SheetClose key={link.href} asChild>
                            <Link href={link.href} className="text-lg text-foreground/80 transition-colors hover:text-foreground">
                            {link.label}
                            </Link>
                        </SheetClose>
                        ))}
                    </nav>
                    <div className="mt-auto flex justify-center gap-2 border-t pt-4">
                        <Button variant="outline" size="icon">
                            <Search className="h-5 w-5" />
                            <span className="sr-only">Buscar</span>
                        </Button>
                        <Button variant="outline" size="icon">
                            <User className="h-5 w-5" />
                            <span className="sr-only">Perfil</span>
                        </Button>
                    </div>
                    </div>
                </SheetContent>
                </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
};

const HeroSection = () => {
  const heroImage = images.find(img => img.id === 'hero-barley')!;
  return (
    <section className="relative h-[70vh] w-full -mt-16">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover"
        priority
        data-ai-hint={heroImage.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground p-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-lg text-white">
          O Sabor Autêntico de Minas
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/90 drop-shadow-md">
          Cervejas artesanais feitas com paixão, tradição e os melhores ingredientes da nossa terra.
        </p>
        <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="#products">Descubra Nossos Sabores</Link>
        </Button>
      </div>
    </section>
  );
}

const AboutSection = () => {
  const aboutImage = images.find(img => img.id === 'about-brewing')!;
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-4xl mb-4 text-accent">Nossa História</h2>
            <div className="space-y-4 text-foreground/80">
              <p>
                Nascida no coração de Minas Gerais, a Mineiro Cerveja é o sonho de uma família apaixonada por cerveja de verdade. Começamos em uma pequena panela na cozinha de casa e, com o tempo, a paixão virou profissão.
              </p>
              <p>
                Nossa filosofia é simples: usar ingredientes locais, respeitar o tempo do processo cervejeiro e colocar um pouco da nossa alma em cada garrafa. Valorizamos a tradição, mas não temos medo de inovar, criando receitas que surpreendem e encantam.
              </p>
              <p>
                Cada cerveja é uma homenagem à nossa terra, rica em sabores e histórias. Convidamos você a fazer parte da nossa jornada e a brindar conosco a arte da cerveja artesanal.
              </p>
            </div>
          </div>
          <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
             <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={aboutImage.imageHint}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const ProductsSection = () => {
  return (
    <section id="products" className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl mb-2 text-accent">Nossas Cervejas</h2>
          <p className="text-lg max-w-3xl mx-auto text-foreground/80">
            De IPAs lupuladas a Stouts encorpadas, temos um rótulo para cada momento e paladar.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {beers.map((beer, index) => (
              <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/4">
                <div className="p-1 h-full">
                  <Card key={beer.name} className="flex flex-col h-full overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader className="p-0 relative h-56">
                      <Image 
                        src={beer.image.imageUrl} 
                        alt={beer.image.description} 
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        data-ai-hint={beer.image.imageHint} 
                      />
                    </CardHeader>
                    <CardContent className="p-4 flex-grow flex flex-col">
                      <CardTitle className="font-headline text-2xl text-primary">{beer.name}</CardTitle>
                      <CardDescription className="text-sm font-bold text-accent mb-2">{beer.style}</CardDescription>
                      <p className="text-foreground/80 text-sm flex-grow">{beer.description}</p>
                    </CardContent>
                    <CardFooter className="p-4 bg-muted/50 mt-auto">
                      <div className="text-xs w-full">
                        <div className="flex items-center gap-2 font-bold mb-1">
                          <Wine className="w-4 h-4 text-accent" />
                          <span>Notas de Prova:</span>
                        </div>
                        <p className="text-foreground/70">{beer.tastingNotes}</p>
                        <div className="flex items-center gap-2 font-bold mt-2">
                          <Hop className="w-4 h-4 text-accent" />
                          <span>ABV: {beer.abv}</span>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}

const RecommendationSection = () => {
  return (
    <section id="recommendations" className="py-16 md:py-24 bg-background">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl mb-2 text-accent">Não sabe o que escolher?</h2>
          <p className="text-lg max-w-3xl mx-auto text-foreground/80">
            Use nosso sommelier de cervejas com IA! Descreva seus gostos e receba uma recomendação personalizada na hora.
          </p>
        </div>
        <BeerRecommendationTool />
      </div>
    </section>
  );
}

const EventsSection = () => {
  return (
    <section id="events" className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl mb-2 text-accent">Notícias e Eventos</h2>
          <p className="text-lg max-w-3xl mx-auto text-foreground/80">
            Fique por dentro das novidades e encontre a gente por aí!
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {events.map((event) => (
             <Card key={event.title} className="flex flex-col md:flex-row overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
               <div className="relative h-48 md:h-auto md:w-1/3">
                <Image
                  src={event.image.imageUrl}
                  alt={event.image.description}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  data-ai-hint={event.image.imageHint}
                />
               </div>
              <div className="flex flex-col p-6 md:w-2/3">
                <CardTitle className="font-headline text-2xl text-primary">{event.title}</CardTitle>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-accent font-semibold my-2">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                   <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <p className="text-foreground/80 text-sm mt-2">{event.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

const Footer = () => {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container py-8 text-center">
        <div className="flex justify-center items-center gap-2 mb-4">
          <Hop className="w-5 h-5"/>
          <Wheat className="w-5 h-5" />
          <Beer className="w-5 h-5" />
        </div>
        <p className="font-headline text-lg">Mineiro Cerveja Hub</p>
        <p className="text-sm text-accent-foreground/80">© {new Date().getFullYear()} Todos os direitos reservados. Beba com moderação.</p>
      </div>
    </footer>
  );
}


export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <RecommendationSection />
        <EventsSection />
      </main>
      <Footer />
    </div>
  );
}

    