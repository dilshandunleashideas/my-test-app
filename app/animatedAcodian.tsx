import Accordion from "./arc"

export const metadata = {
  title: 'Animated Accordion - Cruip Tutorials',
  description: 'Page description',
}



export default function AnimatedAccordionPage() {

  const faqs = [
  {
    title: "What is Kenobi AI and how does it help students?",
    text: "Kenobi AI is an all-in-one academic assistant powered by artificial intelligence. It helps students study more effectively by offering personalized study plans, curriculum-aligned content, adaptive practice questions, mock exams, and smart feedback. Unlike other fragmented tools, Kenobi brings everything into one unified, intelligent platform, helping students learn smarter and score better in their exams.",
    active: true,
  },
  {
    title: "How does Kenobi personalize my study experience?",
    text: "Kenobi creates personalized study schedules based on your exam timeline, strengths, weaknesses, available study time, and goals. As you progress, it adapts dynamically—updating your schedule, adjusting question difficulty, and suggesting high-priority topics to focus on. It’s like having a smart tutor who evolves with your performance.",
    active: false,
  },
  {
    title: "Is Kenobi suitable for my curriculum or exam board?",
    text: "Yes! Kenobi is specifically designed to support local and international curricula. Whether you're preparing for GCE A/L (Sri Lanka), CA Sri Lanka, CIMA, or other academic or professional exams, Kenobi provides syllabus-aligned content and regular updates to ensure you’re always studying what’s most relevant.",
    active: false,
  },
  {
    title: "Is Kenobi free to use, or does it require a subscription?",
    text: "Kenobi operates on a freemium model. You can access essential features like study planning, basic content, and standard practice questions for free. For advanced features—such as Kenobi Teams, mock exams, skill activities, and video lessons—you can upgrade to a premium plan or access it through institutional licensing provided by your school or tutoring center.",
    active: false,
  },
  {
    title: "Can I use Kenobi with my friends or classmates?",
    text: "Yes! Kenobi Teams allows students to form private groups where they can co-manage study plans, share resources, assign tasks, track team progress, and collaborate in real time. It’s perfect for peer study groups, classroom settings, or online tutoring batches that want to stay organized and accountable together.",
    active: false,
  },
  {
    title: "What are Integrated Skill Activities and why do they matter?",
    text: "Integrated Skill Activities help students build real-world competencies—such as critical thinking, ethics, teamwork, adaptability, and data literacy—while learning technical subjects. These tasks are embedded directly into academic modules, blending textbook learning with practical decision-making and professional behavior. Completed activities can even be saved to a personal academic portfolio for career prep or university applications.",
    active: false,
  },
  {
    title: "Are there live or recorded video classes on Kenobi?",
    text: "Kenobi provides pre-recorded, syllabus-aligned video lessons that students can access at any time. These classes are taught by expert educators and organized by topic, making them easy to follow. After watching, students receive AI-generated quizzes, flashcards, and downloadable revision notes to reinforce what they’ve learned.",
    active: false,
  },
  {
    title: "What subjects or exams does Kenobi currently support?",
    text: "Kenobi supports a wide range of high-stakes academic and professional exams including: GCE A/L (Sri Lanka), CA Sri Lanka (Chartered Accountancy), CIMA, and other curriculum-driven exams. We are constantly expanding to include more subjects and regions based on student needs and syllabus updates.",
    active: false,
  },
  {
    title: "How often is the content updated?",
    text: "Kenobi’s content is regularly updated to match changes in official syllabi and exam boards. Our academic team and AI tools ensure you’re always learning from the most accurate and current material—so there’s no risk of preparing with outdated resources.",
    active: false,
  },
  {
    title: "Is my personal data safe on Kenobi?",
    text: "Yes. Kenobi is committed to protecting your privacy. We use secure encryption protocols to store your personal data and never share your information with third parties without your consent. Our platform complies with global data protection standards to ensure a safe and secure learning experience.",
    active: false,
  },
];

  return (
    <main className="relative min-h-screen flex flex-col justify-center  overflow-hidden">
      <div className="w-full max-w-2xl mx-auto px-4 md:px-6 py-24">

        <h1 className="text-2xl font-bold text-slate-900 mb-4">FAQs</h1>

        <div className="divide-y divide-slate-200">
          {faqs.map((faq, index) => (
            <Accordion key={index} title={faq.title} id={`faqs-${index}`} active={faq.active}>
              {faq.text}
            </Accordion>
          ))}
        </div>

      </div>
    </main>
  )
}