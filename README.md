<div align="center">
    <img src="https://res.cloudinary.com/diwkfbsgv/image/upload/q_auto:eco,h_140/v1788087508/gaitano-logo-white_eyypki.png" alt="banner_img">
</div>

<a id="readme-top"></a>

<br />
<br />

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="project-structure">Project Structure</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

A high-performance responsive personal portfolio featuring custom WebGL 3D canvas card objects, GSAP scroll triggers, and mobile touch interactions.

Project Link:
[Eugene Gaitano Portfolio](https://eugene-gaitano.vercel.app)

### Project Structure

```
eugene-gaitano/
├── .git/                           # Git repository data
├── frontend/                       # Frontend application
│   ├── public/                     # Static assets and 3D models (.glb)
│   ├── src/                        # Source code
│   │   ├── assets/                 # Images and icons
│   │   ├── components/             # Reusable components
│   │   │   ├── About/              # About section
│   │   │   ├── Footer/             # Footer component
│   │   │   ├── Hero/               # Hero section
│   │   │   ├── Navbar/             # Navigation bar
│   │   │   ├── Projects/           # Projects showcase
│   │   │   ├── ScrollIndicator/    # Scroll indicator and positions
│   │   │   └── ui/                 # 3D canvas and UI components
│   │   ├── hooks/                  # Custom hooks
│   │   ├── pages/                  # Page components
│   │   ├── shader/                 # GLSL vertex and fragment shaders
│   │   ├── types/                  # Type definitions
│   │   ├── App.tsx                 # Main application component
│   │   ├── index.css               # Global styles
│   │   ├── main.tsx                # Application entry point
│   │   └── scene.ts                # Three.js scene setup
│   ├── eslint.config.js            # ESLint configuration
│   ├── index.html                  # Main HTML file
│   ├── package-lock.json           # Dependency lock file
│   ├── package.json                # Package configuration
│   ├── tsconfig.app.json           # TypeScript application configuration
│   ├── tsconfig.json               # TypeScript configuration
│   ├── tsconfig.node.json          # TypeScript Node configuration
│   └── vite.config.ts              # Vite configuration
├── .gitignore                      # Git ignore rules
└── README.md                       # Project documentation
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

This is an example of how you may approach setting up your project locally. To get a local copy up and running follow these simple example steps.

### Prerequisites

To run you have to have the following requirements installed;

- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

Clone this repo and push changes.

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone git@github.com:dev-gaitano/eugene-gaitano.git

# Step 2: Navigate to the project directory.
cd eugene-gaitano

# Step 3: Navigate to the frontend directory.
cd frontend

# Step 4: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Eugene Gaitano - dev.gaitano@gmail.com

<br />
<br />

<div align="center">
    <a href="https://github.com/dev-gaitano/eugene-gaitano-frontend/issues/new?labels=bug&template=bug-report---.md">Report Bug</a>
    &middot;
    <a href="https://github.com/dev-gaitano/eugene-gaitano-frontend/issues/new?labels=enhancement&template=feature-request---.md">Request Feature</a>
    &middot;
    <a href="#readme-top">back to top</a>
</div>

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[contributors-shield]: https://img.shields.io/github/contributors/dev-gaitano/eugene-gaitano-frontend.svg?style=for-the-badge
[contributors-url]: https://github.com/dev-gaitano/eugene-gaitano-frontend/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/dev-gaitano/eugene-gaitano-frontend.svg?style=for-the-badge
[forks-url]: https://github.com/dev-gaitano/eugene-gaitano-frontend/network/members
[stars-shield]: https://img.shields.io/github/stars/dev-gaitano/eugene-gaitano-frontend.svg?style=for-the-badge
[stars-url]: https://github.com/dev-gaitano/eugene-gaitano-frontend/stargazers
[issues-shield]: https://img.shields.io/github/issues/dev-gaitano/eugene-gaitano-frontend.svg?style=for-the-badge
[issues-url]: https://github.com/dev-gaitano/eugene-gaitano-frontend/issues
[license-shield]: https://img.shields.io/github/license/dev-gaitano/eugene-gaitano-frontend.svg?style=for-the-badge
[license-url]: https://github.com/dev-gaitano/eugene-gaitano-frontend/blob/main/LICENSE
