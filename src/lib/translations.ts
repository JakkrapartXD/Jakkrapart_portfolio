export type Language = 'th' | 'en'

export interface Translations {
  // Navigation
  nav: {
    projects: string
    contact: string
  }
  
  // Hero Section
  hero: {
    title: string
    subtitle: string
    description: string
    contactMe: string
    github: string
    phone: string
    location: string
    available: string
    university: string
  }
  
  // Projects Section
  projects: {
    title: string
    subtitle: string
    technologies: string
    viewWebsite: string
    viewCode: string
    clinicPos: {
      title: string
      description: string
    }
    electronicsSim: {
      title: string
      description: string
    }
    robloxGame: {
      title: string
      description: string
    }
  }
  
  // About Section
  about: {
    title: string
    subtitle: string
    frontend: string
    mobile: string
    backend: string
    design: string
    projects: string
    experience: string
    satisfaction: string
    education: string
    softwareEngineering: string
    rmutl: string
    bachelorDegree: string
    currentlyStudying: string
    networkComputer: string
    cmtc: string
    diploma: string
    graduate: string
    computerTechnology: string
    vocational: string
  }
  
  // Contact Section
  contact: {
    title: string
    subtitle: string
    email: string
    phone: string
    location: string
    viewGithub: string
    name: string
    message: string
    sendMessage: string
    namePlaceholder: string
    emailPlaceholder: string
    messagePlaceholder: string
    workingHours: string
    weekdays: string
    weekends: string
    time1: string
    time2: string
    time3: string
    time4: string
  }
}

export const translations: Record<Language, Translations> = {
  th: {
    nav: {
      projects: 'โปรเจค',
      contact: 'ติดต่อ',
    },
    hero: {
      title: 'Jakkrapart Inpook',
      subtitle: 'นักศึกษา Software Engineering',
      description: 'นักศึกษา Software Engineering ที่มีความหลงใหลในการสร้างโซลูชันที่สร้างสรรค์ผ่านการเขียนโค้ด',
      contactMe: 'ติดต่อผม',
      github: 'GitHub',
      phone: '+66-91-8561232',
      location: 'เชียงใหม่, ประเทศไทย',
      available: 'พร้อมรับโอกาสใหม่ๆ',
      university: 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา',
    },
    projects: {
      title: 'โปรเจคของผม',
      subtitle: 'โปรเจคที่ผมได้พัฒนาในระหว่างการศึกษา',
      technologies: 'เทคโนโลยีที่ใช้',
      viewWebsite: 'ดูเว็บไซต์',
      viewCode: 'ดูโค้ด',
      clinicPos: {
        title: 'Clinic POS & Back-Office',
        description: 'พัฒนา Clinic POS system สำหรับจัดการสต็อก รายงาน และข้อมูลผู้ป่วย สร้าง frontend ด้วย Next.js และ Tailwind CSS เพื่อให้มี interface ที่ใช้งานง่าย เชื่อมต่อกับ backend ผ่าน GraphQL APIs พัฒนา backend ด้วย Bun + Elysia.js สำหรับ CRUD operations, authentication และ role-based access control เก็บข้อมูลอย่างปลอดภัยด้วย PostgreSQL และ Google Cloud Storage เพื่อความน่าเชื่อถือและการปกป้องข้อมูลผู้ป่วย',
      },
      electronicsSim: {
        title: 'Electronic Division Simulator (3D)',
        description: 'พัฒนาเป็นส่วนหนึ่งของโปรเจคทีมที่วิทยาลัยเทคนิคเชียงใหม่ จำลองแผนกอิเล็กทรอนิกส์แบบ 3D พร้อมมินิเกมแบบ interactive เพื่อการเรียนรู้',
      },
      robloxGame: {
        title: 'Roblox Game Project',
        description: 'สร้างการจำลองแผนกอิเล็กทรอนิกส์ใน Roblox รวมถึงมินิเกมเพื่อเสริมการเรียนรู้',
      },
    },
    about: {
      title: 'เกี่ยวกับฉัน',
      subtitle: 'ผมเป็นนักศึกษาชั้นปีที่ 3 สาขาวิศวกรรมซอฟต์แวร์ ที่มีผลการเรียนโดดเด่นด้านการเขียนโปรแกรม การพัฒนาเว็บไซต์ และเทคโนโลยีเชิงสร้างสรรค์ มีทักษะในหลายภาษาและframework พร้อมด้วยความมุ่งมั่นในการเรียนรู้อย่างต่อเนื่อง การทำงานเป็นทีม และการนำความรู้ไปประยุกต์ใช้กับความท้าทายในโลกจริง',
      frontend: 'Frontend',
      mobile: 'Mobile',
      backend: 'Backend',
      design: 'Design',
      projects: 'โปรเจค',
      experience: 'ปีประสบการณ์',
      satisfaction: 'ความพึงพอใจ',
      education: 'การศึกษา',
      softwareEngineering: 'วิศวกรรมซอฟต์แวร์',
      rmutl: 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา',
      bachelorDegree: 'ปริญญาตรี',
      currentlyStudying: 'กำลังศึกษา',
      networkComputer: 'เทคโนโลยีเครือข่ายคอมพิวเตอร์',
      cmtc: 'วิทยาลัยเทคนิคเชียงใหม่',
      diploma: 'ประกาศนียบัตรวิชาชีพชั้นสูง',
      graduate: 'จบการศึกษา',
      computerTechnology: 'เทคโนโลยีคอมพิวเตอร์',
      vocational: 'ประกาศนียบัตรวิชาชีพ',
    },
    contact: {
      title: 'ติดต่อผม',
      subtitle: 'มีโปรเจคน่าสนใจหรือต้องการปรึกษาเรื่องการพัฒนา? ยินดีรับฟังและให้คำแนะนำ',
      email: 'อีเมล',
      phone: 'โทรศัพท์',
      location: 'ที่อยู่',
      viewGithub: 'ดู GitHub ของผม',
      name: 'ชื่อ-นามสกุล',
      message: 'ข้อความ',
      sendMessage: 'ส่งข้อความ',
      namePlaceholder: 'กรอกชื่อ-นามสกุล',
      emailPlaceholder: 'กรอกอีเมล',
      messagePlaceholder: 'กรอกข้อความที่ต้องการสอบถาม...',
      workingHours: 'เวลาทำการ',
      weekdays: 'จันทร์ - ศุกร์',
      weekends: 'เสาร์ - อาทิตย์',
      time1: '9:00 - 18:00',
      time2: '10:00 - 16:00',
      time3: '9:00 - 18:00',
      time4: '10:00 - 16:00',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      title: 'Jakkrapart Inpook',
      subtitle: 'Software Engineering Student',
      description: 'Software Engineering student passionate about creating innovative solutions through code.',
      contactMe: 'Contact Me',
      github: 'GitHub',
      phone: '+66-91-8561232',
      location: 'Chiang Mai, Thailand',
      available: 'Available for opportunities',
      university: 'Rajamangala University of Technology Lanna',
    },
    projects: {
      title: 'My Projects',
      subtitle: 'Projects I developed during my studies',
      technologies: 'Technologies Used',
      viewWebsite: 'View Website',
      viewCode: 'View Code',
      clinicPos: {
        title: 'Clinic POS & Back-Office',
        description: 'Developed a Clinic POS system for inventory/stock management, back-office reporting, and patient data storage. Built the frontend with Next.js and Tailwind CSS for a user-friendly clinic interface. Integrated with the backend using GraphQL APIs. Implemented the backend with Bun + Elysia.js for CRUD operations, authentication, and role-based access control. Stored data securely with PostgreSQL and Google Cloud Storage to ensure reliability and patient data protection.',
      },
      electronicsSim: {
        title: 'Electronic Division Simulator (3D)',
        description: 'Developed as part of a team project at Chiang Mai Technical College, simulating the Electronics Division with interactive mini-games.',
      },
      robloxGame: {
        title: 'Roblox Game Project',
        description: 'Created a simulation of the Electronics Department including mini-games to enhance learning.',
      },
    },
    about: {
      title: 'About Me',
      subtitle: 'Third-year Software Engineering student with strong academic performance in programming, web development, and creative technologies. Skilled in multiple programming languages and frameworks, with a passion for continuous learning, teamwork, and applying knowledge to real-world challenges.',
      frontend: 'Frontend',
      mobile: 'Mobile',
      backend: 'Backend',
      design: 'Design',
      projects: 'Projects',
      experience: 'Years Experience',
      satisfaction: 'Satisfaction',
      education: 'Education',
      softwareEngineering: 'Software Engineering',
      rmutl: 'Rajamangala University of Technology Lanna',
      bachelorDegree: "Bachelor's Degree",
      currentlyStudying: 'Currently Studying',
      networkComputer: 'Network Computer',
      cmtc: 'Chiang Mai Technical College',
      diploma: 'Diploma / Higher Vocational Certificate',
      graduate: 'Graduate',
      computerTechnology: 'Computer Technology Program',
      vocational: 'Vocational Certificate',
    },
    contact: {
      title: 'Contact Me',
      subtitle: 'Have an interesting project or need consultation on development? Happy to listen and provide advice',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      viewGithub: 'View My GitHub',
      name: 'Full Name',
      message: 'Message',
      sendMessage: 'Send Message',
      namePlaceholder: 'Enter your full name',
      emailPlaceholder: 'Enter your email',
      messagePlaceholder: 'Enter your message...',
      workingHours: 'Working Hours',
      weekdays: 'Monday - Friday',
      weekends: 'Saturday - Sunday',
      time1: '9:00 - 18:00',
      time2: '10:00 - 16:00',
      time3: '9:00 - 18:00',
      time4: '10:00 - 16:00',
    },
  },
}
