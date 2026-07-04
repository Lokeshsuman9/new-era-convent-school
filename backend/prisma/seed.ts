import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create roles
  const superAdminRole = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: {
      name: 'SUPER_ADMIN',
      description: 'Super administrator with full access to all system modules.',
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'Administrator with access to edit all content but cannot delete Super Admins.',
    },
  });

  const principalRole = await prisma.role.upsert({
    where: { name: 'PRINCIPAL' },
    update: {},
    create: {
      name: 'PRINCIPAL',
      description: 'Principal role for viewing logs and managing announcements/notices.',
    },
  });

  const officeStaffRole = await prisma.role.upsert({
    where: { name: 'OFFICE_STAFF' },
    update: {},
    create: {
      name: 'OFFICE_STAFF',
      description: 'Office staff role for managing enquiries, downloads, and career applications.',
    },
  });

  // Create permissions
  const permissionsList = [
    { name: 'manage:all', module: 'System', description: 'Full system management access' },
    { name: 'manage:users', module: 'Users', description: 'Create, update and delete users' },
    { name: 'manage:news', module: 'News', description: 'Create, update and delete news articles' },
    { name: 'manage:events', module: 'Events', description: 'Create, update and delete school events' },
    { name: 'manage:notices', module: 'Notices', description: 'Create, update and delete notice board and circulars' },
    { name: 'manage:faculty', module: 'Faculty', description: 'Manage teachers and leadership profile listings' },
    { name: 'manage:gallery', module: 'Gallery', description: 'Upload and delete gallery images and videos' },
    { name: 'manage:downloads', module: 'Downloads', description: 'Upload syllabus, fee structure, holiday lists, etc.' },
    { name: 'manage:settings', module: 'Settings', description: 'Modify global school settings and page designs' },
    { name: 'view:enquiries', module: 'Enquiries', description: 'View and manage student and admission enquiries' },
    { name: 'manage:careers', module: 'Careers', description: 'Manage job vacancies and applications' },
  ];

  for (const perm of permissionsList) {
    const createdPerm = await prisma.permission.upsert({
      where: { name: perm.name },
      update: {},
      create: perm,
    });

    // Link all permissions to Super Admin role
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: superAdminRole.id,
          permissionId: createdPerm.id,
        },
      },
      update: {},
      create: {
        roleId: superAdminRole.id,
        permissionId: createdPerm.id,
      },
    });

    // Link subset of permissions to Admin role
    if (perm.name !== 'manage:all') {
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: adminRole.id,
            permissionId: createdPerm.id,
          },
        },
        update: {},
        create: {
          roleId: adminRole.id,
          permissionId: createdPerm.id,
        },
      });
    }
  }

  // Create super admin user
  const passwordHash = await bcrypt.hash('admin123', 10);
  const adminEmail = 'admin@neweraconvent.com';

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: 'Super Administrator',
      email: adminEmail,
      passwordHash,
      roleId: superAdminRole.id,
      status: 'ACTIVE',
    },
  });

  // Seed default website settings
  const settingsList = [
    { key: 'school_name', value: 'New ERA Convent School' },
    { key: 'school_address', value: 'Baran, Rajasthan - 325205' },
    { key: 'school_phone', value: '+91-9460060000' },
    { key: 'school_email', value: 'info@neweraconvent.com' },
    { key: 'school_whatsapp', value: '919460060000' },
    { key: 'school_tagline', value: 'Nurturing Minds, Shaping Futures' },
    { key: 'school_copyright', value: '© 2026 New ERA Convent School. All Rights Reserved.' },
    { key: 'social_facebook', value: 'https://www.facebook.com/people/New-ERA-Convent-Schoolbaran/100064153987538/' },
    { key: 'social_youtube', value: 'https://youtube.com' },
    { key: 'school_latitude', value: '25.2215' },
    { key: 'school_longitude', value: '76.5165' },
    { key: 'primary_color', value: '#1e3a8a' }, // Royal Blue
    { key: 'secondary_color', value: '#ffffff' }, // White
    { key: 'accent_color', value: '#d97706' }, // Golden
  ];

  for (const set of settingsList) {
    await prisma.setting.upsert({
      where: { key: set.key },
      update: {},
      create: set,
    });
  }

  // Seed mock homepage sections
  const homepageSections = [
    {
      sectionName: 'hero',
      title: 'Welcome to New ERA Convent School',
      subtitle: 'Where Excellence Meets Education in Baran, Rajasthan',
      content: JSON.stringify({
        description: 'Empowering students to achieve their full academic, social, and emotional potential through innovative learning, state-of-the-art infrastructure, and value-based education.',
        primaryButtonText: 'Admission Open 2026-27',
        primaryButtonLink: '/admission',
        secondaryButtonText: 'Explore Campus',
        secondaryButtonLink: '/facilities',
        bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200'
      }),
      isVisible: true,
      displayOrder: 1,
    },
    {
      sectionName: 'principal_message',
      title: 'Principal\'s Message',
      subtitle: 'Nurturing Lifelong Learners',
      content: JSON.stringify({
        name: 'Mrs. Rekha Sharma',
        photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
        message: 'At New ERA Convent School, we believe that education is not just about scoring marks but about building character and fostering curiosity. We provide an environment that challenges our students to reach their highest potential, enabling them to become responsible global citizens.'
      }),
      isVisible: true,
      displayOrder: 2,
    },
    {
      sectionName: 'chairman_message',
      title: 'Chairman\'s Message',
      subtitle: 'Building a Strong Foundation',
      content: JSON.stringify({
        name: 'Mr. R. C. Sharma',
        photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
        message: 'Our vision is to provide quality education that is accessible and futuristic. We have continuously upgraded our campus, classrooms, labs, and staff to prepare our children for the challenges of tomorrow while keeping them rooted in Indian values.'
      }),
      isVisible: true,
      displayOrder: 3,
    },
    {
      sectionName: 'statistics',
      title: 'School at a Glance',
      subtitle: 'Our accomplishments in numbers',
      content: JSON.stringify([
        { label: 'Years of Excellence', value: '15+' },
        { label: 'Students Enrolled', value: '800+' },
        { label: 'Qualified Teachers', value: '35+' },
        { label: 'Smart Classrooms', value: '12' },
        { label: 'Labs & Facilities', value: '6+' }
      ]),
      isVisible: true,
      displayOrder: 4,
    }
  ];

  for (const sec of homepageSections) {
    await prisma.homepageSection.upsert({
      where: { sectionName: sec.sectionName },
      update: {
        title: sec.title,
        subtitle: sec.subtitle,
        content: sec.content,
        isVisible: sec.isVisible,
        displayOrder: sec.displayOrder,
      },
      create: sec,
    });
  }

  // Seed some mock news and notices
  await prisma.news.deleteMany({});
  await prisma.notice.deleteMany({});
  await prisma.news.createMany({
    data: [
      {
        title: 'Admissions Open for Session 2026-2027',
        slug: 'admissions-open-2026-2027',
        summary: 'Registration forms are now available online and offline for Playgroup to Grade XII.',
        content: 'New ERA Convent School, Baran is pleased to announce admissions open for the academic session 2026-2027. We offer state-of-the-art smart classrooms, fully equipped computer and science laboratories, sports facilities, and a dedicated team of educators. Parents can download the admission form from our downloads section or visit the school office during working hours.',
        featuredImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
        category: 'Admissions',
        tags: 'Admission,Registration,Enrolment',
        status: 'PUBLISHED',
        publishedAt: new Date(),
      },
      {
        title: 'Annual Sports Day Celebration 2026',
        slug: 'annual-sports-day-celebration-2026',
        summary: 'Students displayed athletic excellence, teamwork, and sportsmanship on the sports day.',
        content: 'The Annual Sports Meet of New ERA Convent School concluded with great enthusiasm. Students competed in various events including track races, relay runs, long jump, and group displays. The event was inaugurated by the Chief Guest, followed by house-wise march pasts. Blue House bagged the Overall Championship Trophy this year.',
        featuredImage: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800',
        category: 'Sports',
        tags: 'Sports,Athletics,Event',
        status: 'PUBLISHED',
        publishedAt: new Date(),
      }
    ],
  });

  await prisma.notice.createMany({
    data: [
      {
        title: 'Summer Vacation Circular 2026',
        content: 'Dear Parents, the school will remain closed for summer vacations from May 15th to June 30th, 2026. Online homework tasks will be uploaded weekly.',
        category: 'CIRCULAR',
        fileUrl: '/documents/summer_vacation_circular_2026.pdf',
        isVisible: true,
        publishedAt: new Date(),
      },
      {
        title: 'PTM Schedule for Periodic Test I',
        content: 'Parent Teacher Meeting (PTM) for PT-I results is scheduled on Saturday, July 18th, 2026. Timings: 8:30 AM to 11:30 AM. Kindly adhere to the schedule.',
        category: 'NOTICE',
        isVisible: true,
        publishedAt: new Date(),
      }
    ],
  });

  // Seed mock faculty
  await prisma.faculty.deleteMany({});
  await prisma.faculty.createMany({
    data: [
      {
        name: 'Mr. Sunil Mehta',
        designation: 'Senior PGT Mathematics',
        department: 'Mathematics',
        qualification: 'M.Sc. Mathematics, B.Ed.',
        experience: '12 Years',
        email: 'sunil.maths@neweraconvent.com',
        bio: 'Passionate mathematician specializing in secondary & senior secondary coaching for board exams.',
        photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        displayOrder: 1,
        status: 'ACTIVE',
      },
      {
        name: 'Mrs. Neha Sen',
        designation: 'TGT Science',
        department: 'Science',
        qualification: 'B.Sc. Chemistry, B.Ed.',
        experience: '6 Years',
        email: 'neha.science@neweraconvent.com',
        bio: 'Inspiring scientific thinking and hands-on laboratory experiences for middle school classes.',
        photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
        displayOrder: 2,
        status: 'ACTIVE',
      }
    ],
  });

  // Seed mock facilities
  await prisma.facility.deleteMany({});
  await prisma.facility.createMany({
    data: [
      {
        title: 'Computer Laboratory',
        description: 'Modern, air-conditioned lab with 40+ high-speed computers and broad-band internet connection.',
        features: JSON.stringify(['1:1 Computer Ratio', 'High Speed Internet', 'Coding & Robotics Setup', 'Power Backup']),
        imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600',
        displayOrder: 1,
        isVisible: true,
      },
      {
        title: 'Composite Science Laboratory',
        description: 'Fully stocked laboratory with chemical reagents, biological specimens, and physical apparatus for active experiments.',
        features: JSON.stringify(['Safety Outfitting', 'Modern Microscope Station', 'Wide range of specimens', 'Interactive charts']),
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600',
        displayOrder: 2,
        isVisible: true,
      }
    ],
  });

  // Seed default custom pages
  const defaultPages = [
    {
      title: 'About Our School',
      slug: 'about',
      content: '<p>Welcome to New ERA Convent School, Baran. Established with a vision to deliver premium, accessible, and futuristic education, we are a leading private co-educational school offering values-based learning in Rajasthan.</p><p>New ERA Convent School was founded in Baran to address the growing demand for modern english medium education that preserves cultural values. Starting as a small primary school, we have grown into a fully structured institution serving hundreds of families across Baran.</p>',
      showInHeader: true,
      showInFooter: true,
      displayOrder: 1,
    },
    {
      title: 'Admissions Process',
      slug: 'admission',
      content: '<p>Admission to New ERA Convent School is open to all students irrespective of caste, creed, or religion. Registration forms for the new session starting April 2026 are now available at the school office and online.</p><h3>How to Apply:</h3><ul><li>Download the admission form from the downloads section or collect it from the school office.</li><li>Submit the filled form with required documents (TC, Marksheet, Birth Certificate, Aadhaar Card, Passport Photos).</li><li>For junior classes (Playgroup to Grade II), a brief interaction will be conducted.</li><li>For higher classes (Grade III upwards), an entrance assessment in English, Mathematics, and Science will be held.</li></ul>',
      showInHeader: true,
      showInFooter: true,
      displayOrder: 2,
    },
    {
      title: 'Work With Us (Careers)',
      slug: 'careers',
      content: '<p>Join our team of dedicated educators and professionals! New ERA Convent School offers a highly supportive environment, modern teaching aids, and competitive compensation. Explore current openings below and submit your application.</p>',
      showInHeader: true,
      showInFooter: true,
      displayOrder: 3,
    },
    {
      title: 'Contact Us',
      slug: 'contact',
      content: '<p>Have questions about admissions, fees, or school programs? Get in touch with our administrative office. You can visit us during working hours (8:00 AM to 2:00 PM) or fill out the enquiry form below.</p>',
      showInHeader: true,
      showInFooter: true,
      displayOrder: 4,
    },
    {
      title: 'Mandatory Disclosure',
      slug: 'mandatory-disclosure',
      content: '<p>New ERA Convent School complies with all statutory educational disclosures, building safety guidelines, and academic affiliations. Download key regulatory documents and certificates below.</p>',
      showInHeader: false,
      showInFooter: false,
      displayOrder: 5,
    }
  ];

  for (const pg of defaultPages) {
    await prisma.page.upsert({
      where: { slug: pg.slug },
      update: {
        title: pg.title,
        content: pg.content,
        showInHeader: pg.showInHeader,
        showInFooter: pg.showInFooter,
        displayOrder: pg.displayOrder,
      },
      create: pg,
    });
  }

  console.log('Seeding database completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
