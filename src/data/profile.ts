export interface Profile {
  firstName: string
  lastName: string
  role: string
  bio: string
  skills: readonly [string, string, string]
  email: string
  github: string
  linkedin: string
  featuredProject: {
    name: string
    repository: string
    introduction: string
    example: readonly { text: string; highlight?: boolean }[]
    explanationTitle: string
    explanation: string
  }
}

export const profile: Profile = {
  firstName: 'Prathmesh',
  lastName: 'Kate',
  role: 'Software Engineer',
  bio: 'I build reliable APIs and AI-enabled web apps.',
  skills: ['Python', 'React', 'FastAPI'],
  email: 'kateprathamesh968@gmail.com',
  github: 'https://github.com/Prathmeshkate09',
  linkedin: 'https://www.linkedin.com/in/prathmesh-kate-022799257/',
  featuredProject: {
    name: 'ScamShield AI',
    repository: 'https://github.com/Prathmeshkate09/ScamShield-AI',
    introduction: 'ScamShield explains why a message looks suspicious. Here is an illustrative sample.',
    example: [
      { text: '“Your parcel is on hold. Pay a ' },
      { text: '₹5 release fee', highlight: true },
      { text: ' in the ' },
      { text: 'next 10 minutes', highlight: true },
      { text: ' or it will be returned.”' },
    ],
    explanationTitle: 'Two warning signs',
    explanation: 'The small fee makes the request sound harmless. The short deadline pressures you to pay quickly.',
  },
}
