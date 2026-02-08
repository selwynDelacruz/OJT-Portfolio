import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Projects.css';

const SampleWorks = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const workCategories = [
    {
      title: 'Social Media Posters',
      description: 'Designed engaging social media content for library events and programs',
      category: 'Social Media',
      tools: ['Canva', 'Photoshop'],
      thumbnail: '/images/works/fixithub.png',
      images: [
        { url: '/images/works/fixithub.png', caption: 'Fix IT Hub' },
        { url: '/images/works/gantsilyo.png', caption: 'Gantsilyo' },
        { url: '/images/works/V-CLUE.png', caption: 'V-Clue' },
        { url: '/images/works/bee.png', caption: 'Fix IT Hub' }
      ]
    },
    {
      title: 'Event Pubmats',
      description: 'Created promotional materials for various library events and programs',
      category: 'Promotional Design',
      tools: ['Canva', 'Photoshop'],
      thumbnail: '/images/works/bee.png',
      images: [
        { url: '/images/works/bee.png', caption: 'Bee the Best' },
        { url: '/images/works/ITservice.png', caption: 'Workshop Announcement' },
        { url: '/images/works/pubmats/event3.png', caption: 'Community Program' },
      ]
    },
    {
      title: 'Program Booklets',
      description: 'Designed multi-page booklets for library programs and guides',
      category: 'Publication Design',
      tools: ['InDesign', 'Photoshop'],
      thumbnail: '/images/works/booklets/thumbnail.png',
      images: [
        { type: 'flipbook', url: 'https://heyzine.com/flip-book/e555d94cef.html', caption: 'Interactive Flipbook - Program Booklet' },
       
      ]
    }
  ];

  const openCategoryModal = (category) => {
    setSelectedCategory(category);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedCategory(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => 
        prev < selectedCategory.images.length - 1 ? prev + 1 : 0
      );
    }
  };

  const prevImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => 
        prev > 0 ? prev - 1 : selectedCategory.images.length - 1
      );
    }
  };

  return (
    <section id="works" className="projects">
      <div className="projects-container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-in' : ''}`}>Sample Works / Outputs</h2>
        <p className="section-subtitle">
          A collection of design works completed during my internship at Valenzuela City Library
        </p>
        <div ref={gridRef} className={`projects-grid ${gridVisible ? 'animate-in' : ''}`}>
          {workCategories.map((work, index) => (
            <div 
              key={index} 
              className="project-card"
              onClick={() => openCategoryModal(work)}
            >
              <div className="project-image">
                {work.thumbnail ? (
                  <img src={work.thumbnail} alt={work.title} className="work-img" />
                ) : (
                  <div className="image-placeholder">Add Image</div>
                )}
                <div className="work-category">{work.category}</div>
                <div className="work-count">{work.images.length} works</div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{work.title}</h3>
                <p className="project-description">{work.description}</p>
                <div className="project-technologies">
                  {work.tools.map((tool, toolIndex) => (
                    <span key={toolIndex} className="tech-tag">{tool}</span>
                  ))}
                </div>
                <div className="click-hint">Click to view all works →</div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedCategory && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>×</button>
              <h2 className="modal-title">{selectedCategory.title}</h2>
              <p className="modal-category">{selectedCategory.category}</p>
              
              <div className="modal-gallery">
                <button className="gallery-nav prev" onClick={prevImage}>‹</button>
                
                <div className="gallery-main">
                  {selectedCategory.images[currentImageIndex].type === 'flipbook' ? (
                    <iframe
                      src={selectedCategory.images[currentImageIndex].url}
                      className="gallery-flipbook"
                      allowFullScreen
                      title={selectedCategory.images[currentImageIndex].caption}
                    />
                  ) : selectedCategory.images[currentImageIndex].url ? (
                    <img 
                      src={selectedCategory.images[currentImageIndex].url} 
                      alt={selectedCategory.images[currentImageIndex].caption}
                      className="gallery-image"
                    />
                  ) : (
                    <div className="gallery-placeholder">
                      Add image: {selectedCategory.images[currentImageIndex].caption}
                    </div>
                  )}
                  <p className="gallery-caption">
                    {selectedCategory.images[currentImageIndex].caption}
                  </p>
                </div>
                
                <button className="gallery-nav next" onClick={nextImage}>›</button>
              </div>
              
              <div className="gallery-counter">
                {currentImageIndex + 1} / {selectedCategory.images.length}
              </div>
              
              <div className="gallery-thumbnails">
                {selectedCategory.images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`thumbnail ${idx === currentImageIndex ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(idx)}
                  >
                    {img.type === 'flipbook' ? (
                      <div className="thumb-placeholder flipbook-thumb">📖</div>
                    ) : img.url ? (
                      <img src={img.url} alt={img.caption} />
                    ) : (
                      <div className="thumb-placeholder">{idx + 1}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SampleWorks;
