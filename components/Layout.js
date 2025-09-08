import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Navbar from './Navbar-Exact';
import Sidebar from './Sidebar';

export default function Layout({ 
  children, 
  availableDates = [], 
  currentDate, 
  sections = [],
  activeSection,
  onSectionChange 
}) {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const [clickNavigating, setClickNavigating] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 监听滚动，更新活跃section
  useEffect(() => {
    if (!onSectionChange) return;

    const handleScroll = () => {
      // 如果正在点击导航，忽略滚动事件一段时间
      if (clickNavigating) return;
      
      const sections = document.querySelectorAll('.section');
      const scrollPosition = window.scrollY + 150; // 增加偏移量以获得更好的检测
      
      let currentActiveSection = null;
      let minDistance = Infinity;

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const sectionCenter = sectionTop + sectionHeight / 2;
        const distance = Math.abs(scrollPosition - sectionCenter);

        // 找到距离当前滚动位置最近的section
        if (distance < minDistance) {
          minDistance = distance;
          currentActiveSection = sectionId;
        }
      });

      if (currentActiveSection) {
        onSectionChange(currentActiveSection);
      }
    };

    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', scrollListener);
    
    // 初始化时设置正确的active section
    const initializeActiveSection = () => {
      setTimeout(() => {
        handleScroll();
      }, 100);
    };
    
    initializeActiveSection();
    
    return () => window.removeEventListener('scroll', scrollListener);
  }, [onSectionChange]);

  const handleDateChange = (date) => {
    router.push(`/${date}`);
  };

  const handleSectionClick = (sectionId) => {
    // 立即更新活跃section，避免被滚动事件覆盖
    if (onSectionChange) {
      onSectionChange(sectionId);
    }
    
    // 设置点击导航状态，暂时禁用滚动检测
    setClickNavigating(true);
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // 2秒后重新启用滚动检测
    setTimeout(() => {
      setClickNavigating(false);
    }, 2000);
  };

  // 获取当前日报的标题
  const currentReport = availableDates.find(report => report.date === currentDate);
  const pageTitle = currentReport 
    ? `AI日报 - ${currentReport.date} ${currentReport.dayOfWeek}`
    : 'AI日报';

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={currentReport?.summary || "AI行业日报，每日精选AI技术动态、工具推荐和实战经验"} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="app">
        <Navbar 
          availableDates={availableDates}
          currentDate={currentDate}
          onDateChange={handleDateChange}
        />
        
        
        <div className="container">
          {!isMobile && (
            <Sidebar
              sections={sections}
              activeSection={activeSection}
              onSectionClick={handleSectionClick}
            />
          )}
          
          <main className="main-content">
            {children}
          </main>
        </div>
      </div>

      <style jsx>{`
        .app {
          min-height: 100vh;
          background: #fafafa;
        }

        .container {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          gap: 40px;
          padding: 32px;
        }

        .main-content {
          flex: 1;
          min-width: 0;
        }

        @media (max-width: 768px) {
          .container {
            flex-direction: column;
            padding: 16px;
          }
        }
      `}</style>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'PingFang SC', sans-serif;
          background-color: #f8f9fa;
          color: #111827;
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button {
          font-family: inherit;
          cursor: pointer;
        }

        /* 滚动条样式 */
        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        ::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>
    </>
  );
}