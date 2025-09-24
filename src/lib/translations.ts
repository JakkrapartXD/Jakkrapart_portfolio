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
      title: 'MR.Jakkrapart Inpook',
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
        description: 'ระบบ POS สำหรับคลินิก จัดการสต็อก รายงาน และข้อมูลผู้ป่วย',
      },
      electronicsSim: {
        title: 'Electronic Division Simulator (3D)',
        description: 'โปรเจคจำลองแผนกอิเล็กทรอนิกส์แบบ 3D พร้อมมินิเกมเพื่อการเรียนรู้',
      },
      robloxGame: {
        title: 'Roblox Game Project',
        description: 'เกมจำลองแผนกอิเล็กทรอนิกส์ใน Roblox พร้อมมินิเกมเพื่อเสริมการเรียนรู้',
      },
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
      title: 'MR.Jakkrapart Inpook',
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
        description: 'Clinic POS system for inventory management, reporting, and patient data storage',
      },
      electronicsSim: {
        title: 'Electronic Division Simulator (3D)',
        description: '3D simulation of Electronics Division with interactive mini-games for learning',
      },
      robloxGame: {
        title: 'Roblox Game Project',
        description: 'Roblox game simulating Electronics Department with mini-games to enhance learning',
      },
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
