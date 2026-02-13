import { useState } from "react";
import AppNavbar from "./Navbar";
import "./FAQ.css";

/**
 * FAQ Component
 * Displays frequently asked questions in an accordion format
 */
export default function FAQ() {
  // Track which accordion items are open
  const [openItems, setOpenItems] = useState([]);

  const faqData = [
    {
      id: 1,
      question: "What is a 'Champion' in League of Legends?",
      answer: "A 'Champion' is the official term for a playable character in the game League of Legends. This website serves as an archive to document the history and changes some of these champions have undergone over the years."
    },
    {
      id: 2,
      question: "Why does this site focus on champion history?",
      answer: "Our goal is to archive and preserve the history of the game's characters, which can sometimes be lost to time as the game evolves. We want to provide a captivating presentation for both new and veteran players alike."
    },
    {
      id: 3,
      question: "What is a 'splash art'?",
      answer: "'Splash art' is the term for the artwork image associated with a champion in the game client. Many champions have had their original splash art updated over time, and this website showcases some of those changes."
    },
    {
      id: 4,
      question: "Will more champions be added to the archive?",
      answer: "This project was created for SE/COM S 3190 at Iowa State University and currently covers six champions across three pages. The site includes interactive features like quizzes and gameplay submissions to enhance the champion archive experience."
    },
    {
      id: 5,
      question: "Where does the information on this site come from?",
      answer: "The data, including champion information and images, is sourced from Riot Games and third-party League of Legends 'Wikis' that are officially permitted by Riot to collect data."
    },
    {
      id: 6,
      question: "How were the champions on each page selected?",
      answer: "The champions on each content page were chosen for different reasons. Some champions were chosen to match specific themes accurate to the game's lore (Void and Shurima regions). Others were chosen due to personal preference and their significant rework histories."
    },
    {
      id: 7,
      question: "How do I submit my own gameplay clips?",
      answer: "After logging in, navigate to the Upload page from the navigation bar. Select your champion, paste your YouTube video link, and add a description. All submissions are reviewed by admins before being displayed publicly."
    },
    {
      id: 8,
      question: "What is the quiz feature?",
      answer: "The quiz feature tests your knowledge about champion history, abilities, and legendary moments. You can choose between 5-20 questions, and your results are saved to your dashboard for future reference."
    },
    {
      id: 9,
      question: "How do I view my submitted clips?",
      answer: "Log in and navigate to your Dashboard from the navigation bar. You'll see all your gameplay submissions with their approval status (Pending or Approved), along with your quiz history."
    },
    {
      id: 10,
      question: "How does the champion search work?",
      answer: "Use the 'Jump to champion...' dropdown in the navigation bar to quickly navigate to any champion's page. The dropdown lists all champions alphabetically for easy access."
    }
  ];


  const toggleItem = (id) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  // Expand all items
  const expandAll = () => {
    setOpenItems(faqData.map(item => item.id));
  };

  // Collapse all items
  const collapseAll = () => {
    setOpenItems([]);
  };

  return (
    <div className="faq-page shurima-theme">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container faq-main">
        <div className="nav-wrapper-morg">
          <nav className="navbar navbar-morg">
            <div className="container-fluid">
              <span className="navbar-brand">FAQ</span>
            </div>
          </nav>
        </div>

        <h1 className="page-title">Frequently Asked Questions</h1>

        {/* Control Buttons */}
        <div className="faq-controls">
          <button className="control-btn" onClick={expandAll}>
            Expand All
          </button>
          <button className="control-btn" onClick={collapseAll}>
            Collapse All
          </button>
        </div>

        {/* Accordion */}
        <div className="faq-accordion">
          {faqData.map((item) => (
            <div key={item.id} className="accordion-item">
              <button
                className={`accordion-header ${openItems.includes(item.id) ? 'active' : ''}`}
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.question}</span>
                <span className="accordion-icon">
                  {openItems.includes(item.id) ? '−' : '+'}
                </span>
              </button>
              
              {openItems.includes(item.id) && (
                <div className="accordion-body">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="divbreak"></div>
      </main>

      {/* Footer */}
      <footer className="container py-4">
        <div className="row">
          <div className="col-12 col-md text-center">
            <hr style={{ borderColor: "#c89b3c" }} />
            <p className="d-block mb-3 text-muted">
              &copy; 2025 | NM_16 - Morgan Crane & John Hartnett
            </p>
            <p className="text-muted">SE/COM S 3190, Fall 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
