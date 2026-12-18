
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  selectedIngredient: any = null;
  menuOpen = false;
  scrollToSection(sectionId: string, event: Event) {
  event.preventDefault();

  this.menuOpen = false;

  const section = document.getElementById(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

  ingredients = [
  {
    name: 'Raw Rice',
    tamil: 'பச்சரிசி',
    scientific: 'Oryza sativa',
    image: 'images/rice.jpg',
    description: 'One of the five ingredients of Panchamutti Kanji, reviewed for its nutritional and biological properties.'
  },
  {
    name: 'Green Gram',
    tamil: 'பாசிப்பயறு',
    scientific: 'Vigna radiata',
    image: 'images/green-gram.jpg',
    description: 'Green gram sprouts have been studied for immune responses and antioxidant status in poultry. Green gram also contributes to biological nitrogen fixation through its association with suitable soil bacteria.'
  },
  {
    name: 'Black Gram',
    tamil: 'உளுந்து',
    scientific: 'Vigna mungo',
    image: 'images/black-gram.jpg',
    description: 'Black gram sprouts have been studied for immune responses and antioxidant status in poultry. Black gram also has agricultural significance through biological nitrogen fixation.'
  },
  {
    name: 'Bengal Gram',
    tamil: 'கொண்டைக்கடலை',
    scientific: 'Cicer arietinum',
    image: 'images/bengal-gram.jpg',
    description: 'A pulse ingredient of Panchamutti Kanji with nutritional and agricultural importance. Its association with suitable soil bacteria supports biological nitrogen fixation.'
  },
  {
    name: 'Pigeon Pea',
    tamil: 'துவரை',
    scientific: 'Cajanus cajan',
    image: 'images/pigeon-pea.jpg',
    description: 'A pulse ingredient of Panchamutti Kanji that contributes to biological nitrogen fixation, supporting soil fertility and sustainable agriculture.'
  }
];

  healthCategories = [
  {
    icon: '👤',
    title: 'Human Health',
    description: 'Panchamutti Kanji is traditionally used as a nutritional supplement. The nutritional value of its ingredients, along with their reported antioxidant and potential anticancer activities, provides scope for further research.'
  },
  {
    icon: '🐄',
    title: 'Animal Health',
    description: 'Studies on green gram and black gram sprouts have examined immune responses and antioxidant status in poultry. Research on pulse-based animal feeds has also explored their nutritional benefits and effects on gut health.'
  },
  {
    icon: '🌱',
    title: 'Environmental Health',
    description: 'Green gram, black gram, Bengal gram and pigeon pea can contribute to biological nitrogen fixation through their association with suitable soil bacteria, supporting soil fertility and sustainable agriculture.'
  }
];
  evidenceMatrix = [
  {
    ingredient: 'Panchamutti Kanji',
    domain: 'Human Health',
    researchArea: 'Traditional nutrition',
    finding: 'Traditionally used as a nutritional supplement.',
    evidence: 'Siddha literature review'
  },
  {
    ingredient: 'Selected PMK ingredients',
    domain: 'Human Health',
    researchArea: 'Antioxidant and anticancer potential',
    finding: 'Reported biological activities provide scope for further research.',
    evidence: 'Reviewed scientific literature'
  },
  {
    ingredient: 'Green gram and black gram sprouts',
    domain: 'Animal Health',
    researchArea: 'Immune response and antioxidant status',
    finding: 'Studies have examined immune responses and antioxidant status in poultry.',
    evidence: 'Poultry studies'
  },
  {
    ingredient: 'Pulse-based animal feeds',
    domain: 'Animal Health',
    researchArea: 'Nutrition and gut health',
    finding: 'Research has explored nutritional benefits and effects on gut health.',
    evidence: 'Animal feed studies'
  },
  {
    ingredient: 'Green gram, black gram, Bengal gram and pigeon pea',
    domain: 'Environmental Health',
    researchArea: 'Biological nitrogen fixation',
    finding: 'Association with suitable soil bacteria supports soil fertility and sustainable agriculture.',
    evidence: 'Agricultural literature'
  }
];

selectedDomain = 'All';

domains = [
  'All',
  'Human Health',
  'Animal Health',
  'Environmental Health'
];

get filteredEvidence() {
  return this.selectedDomain === 'All'
    ? this.evidenceMatrix
    : this.evidenceMatrix.filter(
        item => item.domain === this.selectedDomain
      );
}

selectDomain(domain: string) {
  this.selectedDomain = domain;
}

anticancerStudies = [
  {
    ingredient: 'Bengal Gram',
    scientific: 'Cicer arietinum',
    plantPart: 'Sprouts',
    compound: 'Isoflavones',
    model: 'MCF-7 and SKBr3 cell lines',
    mechanism: 'Mitochondrial apoptosis',
    finding: 'Reduced cancer cell proliferation and increased programmed cell death in laboratory studies.',
    author: 'Chen et al., 2015',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25287332/'
  },
  {
    ingredient: 'Pigeon Pea',
    scientific: 'Cajanus cajan',
    plantPart: 'Roots',
    compound: 'Cajanol',
    model: 'MCF-7 cell line',
    mechanism: 'Cell cycle arrest and apoptosis',
    finding: 'Laboratory experiments reported G2/M cell cycle arrest and mitochondrial apoptosis.',
    author: 'Luo et al., 2010',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20638373/'
  }
];

  references = [
    {
      title: 'Research Article 01',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9064785/'
    },
    {
      title: 'Research Article 02',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3648746/'
    },
    {
  title: 'Luo et al. (2010) — Cajanol and apoptosis in breast cancer cells',
  url: 'https://pubmed.ncbi.nlm.nih.gov/20638373/'
},
{
  title: 'Chen et al. (2015) — Chickpea sprout isoflavones and apoptosis',
  url: 'https://pubmed.ncbi.nlm.nih.gov/25287332/'
},
    {
      title: 'Research Article 05',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7803852/'
    },
    {
      title: 'Research Article 06',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9642937/'
    },
    {
      title: 'Research Article 07',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6627095/'
    }
  ];

  openIngredient(ingredient: any) {
    this.selectedIngredient = ingredient;
  }

  closeIngredient() {
    this.selectedIngredient = null;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
