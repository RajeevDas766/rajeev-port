export function matchAssistantAnswer(question, portfolio) {
  const q = question.toLowerCase();
  const projects = portfolio?.projects || [];
  const skillGroups = portfolio?.skillGroups || [];
  const experience = portfolio?.experienceAndCerts || [];
  const degrees = portfolio?.educationDegrees || [];
  const profile = portfolio?.profile || {};

  // Specific project lookup
  const matchedProject = projects.find((project) => {
    const firstWord = project.title.toLowerCase().split(/\s+/)[0];
    return q.includes(project.id) || (firstWord.length > 3 && q.includes(firstWord));
  });

  if (matchedProject) {
    return {
      answer: `${matchedProject.title} (${matchedProject.eyebrow}): ${matchedProject.description} Stack: ${matchedProject.stackSummary}.`,
      jump: '#projects',
      jumpLabel: 'View Projects',
    };
  }

  if (
    /skill|mern|mean|react|next|express|node|mongo|mysql|docker|typescript|javascript|python|tailwind|socket|webrtc|stack|tech/.test(
      q
    )
  ) {
    const allSkills = skillGroups.flatMap((group) => group.items.map((item) => item.label));
    return {
      answer: `Core stack: ${allSkills.join(', ')}.`,
      jump: '#skills',
      jumpLabel: 'View Skills',
    };
  }

  if (/project|app|work|portfolio|built|shipped|ecommerce|e-commerce|video|food|grocery/.test(q)) {
    const names = projects.map((project) => project.title.split(' — ')[0]).join(', ');
    return {
      answer: `${projects.length} projects are featured: ${names}. Expand "Architecture" on any card for stack details.`,
      jump: '#projects',
      jumpLabel: 'View Projects',
    };
  }

  if (/aws|cert|wscube|soc|marketing|experience|freelance|work history/.test(q)) {
    const summary = experience.map((item) => `${item.title} (${item.date})`).join('; ');
    return {
      answer: `Experience & certifications: ${summary}.`,
      jump: '#experience',
      jumpLabel: 'View Experience',
    };
  }

  if (/educat|mca|bca|university|college|degree|cgpa|school|sage|mats/.test(q)) {
    const summary = degrees
      .map((degree) => `${degree.title} at ${degree.subtitle} (${degree.badge})`)
      .join(' and ');
    return {
      answer: `Education: ${summary}.`,
      jump: '#education',
      jumpLabel: 'View Education',
    };
  }

  if (/contact|email|phone|hire|reach|message|location|indore|number/.test(q)) {
    return {
      answer: `Reach ${profile.name || 'Rajeev Das'} at ${profile.email || 'rajeevdas766@gmail.com'} or ${profile.phone || '+91 8349966394'} (${profile.location || 'Indore, India'}), or send a message using the Contact form below.`,
      jump: '#contact',
      jumpLabel: 'Contact Rajeev',
    };
  }

  return {
    answer: `${profile.name || 'Rajeev Das'} is a ${profile.role || 'Full Stack Developer'} in ${profile.location || 'Indore, India'} focused on MERN, Next.js, and TypeScript. Try asking about WeLook, ChatUs, skills, AWS certification, education, or contact details.`,
    jump: '#projects',
    jumpLabel: 'View Projects',
  };
}
