import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-12 font-sans dark:bg-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* En-tête avec titre principal */}
        <header className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Qu'est-ce qu'un portfolio ?
          </h1>
          <div className="mx-auto h-1 w-24 rounded-full bg-blue-600"></div>
        </header>

        {/* Introduction avec l'exemple de Cabrel */}
        <section className="mb-16 rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900/50 sm:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            Un exemple concret
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            Imaginons <span className="font-medium text-blue-600 dark:text-blue-400">Cabrel</span>, un jeune docteur en informatique qui vient tout juste de décrocher son diplôme. 
            Il est à la recherche d'un poste de <span className="font-medium">Data Scientist</span> dans une entreprise de la place. 
            Pour maximiser ses chances, il va utiliser son portfolio afin de présenter son expérience et ses projets 
            à l'entreprise ciblée et décrocher ce job tant convoité.
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            Son portfolio contient une collection de ses projets, des commentaires personnels expliquant sa démarche 
            conceptuelle, les ressources mobilisées, les défis rencontrés et les résultats escomptés.
          </p>
        </section>

        {/* Définition et but du portfolio */}
        <section className="mb-16 rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900/50 sm:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            Définition
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            Un portfolio est une collection <span className="font-medium">organisée et structurée</span> combinant à la fois 
            travaux et réflexions. On parle de <span className="italic">"trace d'apprentissage"</span> — une preuve tangible 
            du chemin parcouru et des compétences acquises.
          </p>

          <div className="rounded-xl bg-blue-50 p-5 dark:bg-blue-950/30">
            <h3 className="mb-3 text-xl font-semibold text-zinc-800 dark:text-zinc-100">
              🎯 Objectifs du portfolio
            </h3>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="mt-1 text-blue-600 dark:text-blue-400">✓</span>
                <span><strong>Développer</strong> sa réflexion et ses compétences</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-blue-600 dark:text-blue-400">✓</span>
                <span><strong>Certifier</strong> ses compétences auprès de futurs employeurs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-blue-600 dark:text-blue-400">✓</span>
                <span><strong>Valoriser</strong> son parcours et ses réalisations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-blue-600 dark:text-blue-400">✓</span>
                <span><strong>Se démarquer</strong> sur le marché du travail</span>
              </li>
            </ul>
          </div>
        </section>

        {/* ===== PORTFOLIO COMPLET DE CABREL ===== */}
        <section className="mb-16 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
          {/* En-tête du portfolio */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold backdrop-blur-sm">
                CD
              </div>
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Cabrel Djontu</h2>
                <p className="text-blue-100">Docteur en Informatique - Spécialité Data Science</p>
                <div className="mt-2 flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full bg-white/20 px-3 py-1">cabrel.d@email.com</span>
                  <span className="rounded-full bg-white/20 px-3 py-1">+33 6 12 34 56 78</span>
                  <span className="rounded-full bg-white/20 px-3 py-1">Paris, France</span>
                </div>
              </div>
            </div>
          </div>

          {/* À propos */}
          <div className="border-b border-zinc-200 p-6 dark:border-zinc-800 sm:p-8">
            <h3 className="mb-3 text-xl font-semibold text-zinc-800 dark:text-zinc-100">📋 À propos</h3>
            <p className="text-zinc-700 dark:text-zinc-300">
              Jeune docteur passionné par l'intelligence artificielle et l'analyse de données. 
              Fort de 3 années d'expérience en recherche appliquée, je cherche à mettre mes compétences 
              au service de projets innovants dans le domaine de la santé et de l'environnement.
            </p>
          </div>

          {/* Compétences */}
          <div className="border-b border-zinc-200 p-6 dark:border-zinc-800 sm:p-8">
            <h3 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-100">💻 Compétences</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Python</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Avancé</p>
              </div>
              <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                <p className="font-medium text-zinc-800 dark:text-zinc-200">TensorFlow</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Intermédiaire</p>
              </div>
              <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                <p className="font-medium text-zinc-800 dark:text-zinc-200">SQL</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Avancé</p>
              </div>
              <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                <p className="font-medium text-zinc-800 dark:text-zinc-200">PyTorch</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Intermédiaire</p>
              </div>
              <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Power BI</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Avancé</p>
              </div>
              <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Git</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Avancé</p>
              </div>
            </div>
          </div>

          {/* Projets */}
          <div className="border-b border-zinc-200 p-6 dark:border-zinc-800 sm:p-8">
            <h3 className="mb-6 text-xl font-semibold text-zinc-800 dark:text-zinc-100">🚀 Projets réalisés</h3>
            
            {/* Projet 1 */}
            <div className="mb-8 rounded-xl bg-zinc-50 p-5 dark:bg-zinc-800/50">
              <h4 className="mb-2 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                Détection précoce de maladies cardiaques par IA
              </h4>
              <p className="mb-3 text-sm text-blue-600 dark:text-blue-400">2024 - Thèse de doctorat</p>
              
              <div className="mb-3 space-y-2 text-zinc-700 dark:text-zinc-300">
                <p>
                  <span className="font-medium">🎯 Objectif :</span> Développer un modèle prédictif pour détecter les risques cardiovasculaires à partir de données patients.
                </p>
                <p>
                  <span className="font-medium">💡 Démarche conceptuelle :</span> Analyse de 50 000 dossiers médicaux anonymisés, utilisation de réseaux de neurones profonds et de techniques d'explicabilité (SHAP, LIME).
                </p>
                <p>
                  <span className="font-medium">🛠️ Ressources mobilisées :</span> Python, TensorFlow, Pandas, Scikit-learn, Jupyter Notebook, Google Cloud Platform.
                </p>
                <p>
                  <span className="font-medium">⚡ Défis rencontrés :</span> Données déséquilibrées (peu de cas positifs), protection des données sensibles, interprétabilité des résultats pour les médecins.
                </p>
                <p>
                  <span className="font-medium">📊 Résultats :</span> Précision de 92% en détection, publication dans "Journal of Medical AI", code open-source avec 150+ étoiles sur GitHub.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700 dark:bg-blue-900 dark:text-blue-300">#DeepLearning</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700 dark:bg-blue-900 dark:text-blue-300">#Santé</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700 dark:bg-blue-900 dark:text-blue-300">#Recherche</span>
              </div>
            </div>

            {/* Projet 2 */}
            <div className="rounded-xl bg-zinc-50 p-5 dark:bg-zinc-800/50">
              <h4 className="mb-2 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                Optimisation des tournées de livraison éco-responsables
              </h4>
              <p className="mb-3 text-sm text-blue-600 dark:text-blue-400">2023 - Projet de recherche</p>
              
              <div className="mb-3 space-y-2 text-zinc-700 dark:text-zinc-300">
                <p>
                  <span className="font-medium">🎯 Objectif :</span> Réduire l'empreinte carbone des livraisons urbaines par un algorithme d'optimisation.
                </p>
                <p>
                  <span className="font-medium">💡 Démarche conceptuelle :</span> Modélisation du problème de tournées de véhicules (VRP) avec contraintes environnementales, implémentation d'algorithmes génétiques.
                </p>
                <p>
                  <span className="font-medium">🛠️ Ressources mobilisées :</span> Python, OR-Tools, Google Maps API, PostgreSQL, Streamlit pour la démo.
                </p>
                <p>
                  <span className="font-medium">⚡ Défis rencontrés :</span> Complexité computationnelle (NP-difficile), intégration des données trafic en temps réel, adoption par les livreurs.
                </p>
                <p>
                  <span className="font-medium">📊 Résultats :</span> Réduction de 23% des émissions CO₂, prototype testé par une startup de livraison, prix "GreenTech Innovation".
                </p>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700 dark:bg-green-900 dark:text-green-300">#Optimisation</span>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700 dark:bg-green-900 dark:text-green-300">#Environnement</span>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700 dark:bg-green-900 dark:text-green-300">#Logistique</span>
              </div>
            </div>
          </div>

          {/* Formation */}
          <div className="border-b border-zinc-200 p-6 dark:border-zinc-800 sm:p-8">
            <h3 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-100">🎓 Formation</h3>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Doctorat en Informatique (Data Science)</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Sorbonne Université | 2021-2024</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">Thèse : "Apprentissage profond pour la prédiction de risques cardiovasculaires"</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Master Intelligence Artificielle</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Université Paris-Saclay | 2019-2021</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">Mention Très Bien</p>
              </div>
            </div>
          </div>

          {/* Expérience */}
          <div className="border-b border-zinc-200 p-6 dark:border-zinc-800 sm:p-8">
            <h3 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-100">💼 Expérience</h3>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Chercheur doctorant (Data Scientist)</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">INSERM | 2021-2024</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">Analyse de données médicales, développement de modèles prédictifs, publication scientifique.</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Stagiaire Data Scientist</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Capgemini | 2021 (6 mois)</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">Création d'un tableau de bord interactif pour le suivi des performances commerciales.</p>
              </div>
            </div>
          </div>

          {/* Publications */}
          <div className="p-6 sm:p-8">
            <h3 className="mb-3 text-xl font-semibold text-zinc-800 dark:text-zinc-100">📝 Publications</h3>
            <ul className="list-inside list-disc space-y-1 text-zinc-700 dark:text-zinc-300">
              <li>Djontu C., et al. (2024). "Deep Learning for Early Cardiac Risk Prediction". Journal of Medical AI.</li>
              <li>Djontu C., Martin P. (2023). "Green Vehicle Routing with Genetic Algorithms". Conference IEEE ICTAI.</li>
            </ul>
          </div>

          {/* Contact Call-to-Action */}
          <div className="border-t border-zinc-200 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-800/50 sm:p-8">
            <p className="mb-3 text-zinc-700 dark:text-zinc-300">
              Intéressé par mon profil ? Téléchargez mon CV complet ou contactez-moi directement !
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link 
                href="/cv-cabrel.pdf" 
                className="rounded-lg bg-blue-600 px-6 py-2 text-white transition hover:bg-blue-700"
              >
                📄 Télécharger CV
              </Link>
              <Link 
                href="/contact" 
                className="rounded-lg border border-blue-600 px-6 py-2 text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950"
              >
                ✉️ Me contacter
              </Link>
            </div>
          </div>
        </section>

        {/* Citation inspirante */}
        <footer className="mt-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>Un portfolio bien construit est votre meilleur ambassadeur professionnel.</p>
        </footer>
      </div>
    </main>
  );
}
