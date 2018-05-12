import React from 'react';
import HomeTabs from '../elements/HomeTabs';
import Subscribe from '../elements/Subscribe';
import Team from '../elements/Team';
import scrollTo from '../utils/scrollTo';

const navigate = (e, section) => {
  e.preventDefault();
  scrollTo(document.getElementById(section).offsetTop);
}

const Home = () => (
  <div className="Home">
    <div className="Menu">
      <div className="LeftArea">
        <a href="/"><img src="/img/logo-white.png" className="Logo" alt="Mentat" /></a>
      </div>
      <div className="RightArea">
        <a href="/" onClick={ e => navigate(e, 'welcome') }>welcome</a>
        <a href="/" onClick={ e => navigate(e, 'about') }>about</a>
        <a href="/" onClick={ e => navigate(e, 'team') }>team</a>
        <a href="/pdf/mentat-litepaper.pdf" target="_blank" className="Button">litepaper</a>
        <a href="https://t.me/mentatorg" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-paper-plane" />
        </a>
        <a href="https://www.facebook.com/Mentat-2057495954491282/" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-facebook" />
        </a>
        <a href="https://twitter.com/mentatorg" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-twitter" />
        </a>
        <a href="https://medium.com/mentatorg" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-medium" />
        </a>
      </div>
    </div>
    <div className="MobileMenu">
      <a href="/"><img src="/img/logo-white.png" className="Logo" alt="Mentat" /></a>
      <a href="/pdf/mentat-litepaper.pdf" target="_blank" className="Button">litepaper</a>
      <div className="SocialLinks">
        <a href="https://t.me/mentatorg" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-paper-plane" />
        </a>
        <a href="https://www.facebook.com/Mentat-2057495954491282/" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-facebook" />
        </a>
        <a href="https://twitter.com/mentatorg" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-twitter" />
        </a>
        <a href="https://medium.com/mentatorg" target="_blank" rel="nofollow noreferrer noopener" className="SocialLink">
          <span className="icon-medium" />
        </a>
      </div>
    </div>
    <div className="Hero">
      <div className="CenterContent" id="welcome">
        <h1>The next evolution of work.</h1>
        <h2>A decentralized market for on-demand human skill and intelligence, injected seamlessly into any application.</h2>
        <Subscribe />
      </div>
      <div className="Scroll">
        <p>Scroll</p>
        <div className="bounce icon-down-open-big" />
      </div>
    </div>
    <section className="About">
      <div className="Intro CenterContent">
        <h2 id="about">What is Mentat?</h2>
        <p>Mentat is a blockchain-powered marketplace where applications can source intelligence from an on-demand, distributed workforce of human agents. Our platform enables anyone, from anywhere in the world, to offer their skills and knowledge to applications in exchange for instant, fee-less payment. Mentat's query-response smart contracts allow human intelligence tasks to plug into computer processes asynchronously, eliminating the time and cost inefficiencies typically associated with human workers. </p>
        <p>Our crypto-economic incentive system sports a pricing model that ensures that human agents are always available to meet the next request, skill tracking through distributed ledger technology to allow applications to target select skilled agents, and a peer review process that ensures accurate work, while moving more work towards the most successful agents. Mentat combines a machine-focused process with human-focused pricing, allowing fair earnings and business efficiency to coexist.</p>
      </div>
      <div className="Description">
        <HomeTabs />
      </div>
    </section>
    <section className="Team" id="team">
      <h2 id="about">Our Team</h2>
      <Team />
    </section>
    <section className="MailingList">
      <h3>Join our mailing list for updates</h3>
      <Subscribe />
    </section>
    <section className="Footer">
      <div className="CenterContent">
        <div className="SocialLinks">
          <a href="https://t.me/mentatorg" target="_blank" rel="nofollow noreferrer noopener">
            <span className="icon-paper-plane" />
          </a>
          <a href="https://www.facebook.com/Mentat-2057495954491282/" target="_blank" rel="nofollow noreferrer noopener">
            <span className="icon-facebook" />
          </a>
          <a href="https://twitter.com/mentatorg" target="_blank" rel="nofollow noreferrer noopener">
            <span className="icon-twitter" />
          </a>
          <a href="https://medium.com/mentatorg" target="_blank" rel="nofollow noreferrer noopener">
            <span className="icon-medium" />
          </a>
        </div>
        <p>© 2018 MENTAT</p>
      </div>
    </section>
  </div>
);

export default Home;
