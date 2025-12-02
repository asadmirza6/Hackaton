import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Hands-on Humanoid Modules',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Step through Module 1–4, combining ROS 2, Gazebo, Unity, NVIDIA Isaac, and VLA to craft a full-stack humanoid.
      </>
    ),
  },
  {
    title: 'Simulations You Can Trust',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Every lesson shares configuration, URDFs, physics settings, and assets so your simulations mirror real labs and bridges to the physical world.
      </>
    ),
  },
  {
    title: 'RAG-powered Physical AI Tutor',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        A secure, login-gated chatbot answers only from the book, cites lessons, and stays grounded using knowledge-base updates captured from these docs.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
