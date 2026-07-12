
import { useState, useEffect } from 'react';
import Header from './components/Header';
import FullscreenButton from './components/Fullscreen';




//Cette partie sert à stocker les données des histogrammes et à calculer les totaux (total collecté + objectif global).
const categories = [
  { id: 1, nom: "Achat terrain", valeur: 130000, objectif: 130000, actif: true, couleur: "#4caf50" },
  { id: 2, nom: "Dépollution", valeur: 12000, objectif: 200000, actif: true, couleur: "#ff9800" },
  { id: 3, nom: "Gross volume(1)", valeur: 0, objectif: 300000, actif: false, couleur: "#9e9e9e" },
  { id: 4, nom: "Gross volume(2)", valeur: 0, objectif: 300000, actif: false, couleur: "#9e9e9e" }
];

const totalCollecte = categories.filter(cat => cat.actif).reduce((sum, cat) => sum + cat.valeur, 0);
const objectifGlobal = categories.filter(cat => cat.actif).reduce((sum, cat) => sum + cat.objectif, 0);

function App() {
  const donsCollectes = 275549.76;
  const objectif = 700000;
  const pourcentage = (donsCollectes / objectif) * 100;

  // Messages qui changent toutes les 20 secondes (français ↔ arabe)

  const messages = [
    { texte: " Qu'Allah accepte vos dons - تَقَبَّلَ اللَّهُ مِنْكُمْ", langue: "français" },
    { texte: " Bâtissons ensemble notre future mosquée - لِنَبْنِ مَعًا مَسْجِدَنَا الْمُسْتَقْبَلِيَّ", langue: "français" },
    { texte: " La générosité est la clé du paradis -الكَرَمُ مِفْتَاحُ الْجَنَّةِ", langue: "français" },
  ];

  const [indexMessage, setIndexMessage] = useState(0);
  const [heureActuelle, setHeureActuelle] = useState(new Date());
  
  
  // Change le message toutes les 20 secondes
  useEffect(() => {
    const intervalMessages = setInterval(() => {
      setIndexMessage((prev) => (prev + 1) % messages.length);
    }, 5000); // 20 secondes

    // Affiche l'heure pour la télé (optionnel)
    const intervalHeure = setInterval(() => {
      setHeureActuelle(new Date());
    }, 1000);
    
   
    return () => {
      clearInterval(intervalMessages);
      clearInterval(intervalHeure);
    };
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      //justifyContent: 'center',
      alignItems: 'center',
      padding: '20px 10px',
      backgroundColor: '#f5f0e0',
      boxSizing: 'border-box'
    }}>
      <FullscreenButton />
      
      

{/* ===== CONTENEUR PARENT (prépare l'espace) ===== */}
<div style={{
  width: '100vw',
  maxWidth: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 30px',
  marginBottom: '10px',
  backgroundColor: 'rgba(255,255,255,0.2)',
  borderRadius: '10px',
  boxSizing: 'border-box',
  position:'relative',
  //left:'0',
  //right:'0'

}}>



{/* ===== ENFANT 1 : DATE (ses propres critères) ===== */}
  <div style={{
    fontWeight: 'bold',             // Texte en gras
    fontSize: 'clamp(18px, 3.6vw, 38px)', //Taille adaptative
    color: '#2c3e2f',              // Couleur verte
    fontFamily: 'monospace',       // Police spécifique
    marginRight:'auto'
    
  }}>
    {new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(heureActuelle)}

  </div>

{/* ===== ENFANT 2 : HEURE (ses propres critères) ===== */}
  <div style={{
    fontWeight: 'bold',             // Texte en gras
    fontSize: 'clamp(18px, 3.6vw, 38px)', // Taille adaptative (plus grande)
    color: '#2c3e2f',              // Couleur vert foncé (différente)
    fontFamily: 'monospace',       // Police spécifique
    marginLeft:'auto'
  }}>
    {heureActuelle.toLocaleTimeString('fr-FR')}
  </div>

  </div> {/* fermeture du parent  */}
  



      {/* Titre principal */}
      <h1 style={{
        fontSize: 'clamp(20px, 5vw, 40px)',
        fontWeight: 'bold',
        color: '#2c3e2f',
        textAlign: 'center',
        fontStyle: 'italic',
        marginTop: '1px',
        marginBottom: '30px',
        letterSpacing: '3.5px'
      }}>
        PROJET DE CONSTRUCTION DE NOTRE NOUVELLE MOSQUÉE
      </h1>

      {/* Première citation */}
      {/*
      <p style={{
        fontSize: 'clamp(16px, 3vw, 38px)',
        fontWeight: 'bold',
        lineHeight: '1.6',
        color: '#333',
        textAlign: 'center',
        fontStyle: 'italic',
        maxWidth: '900px',
        margin: '15px auto',
        padding: '0 20px'
      }}>
        "Ensemble, continuons à bâtir notre maison d'ici-bas pour préparer notre demeure de l'au-delà. 
        Vos dons font grandir ce noble projet !"
      </p>
      */}
      {/* BarakAllahoufikoum */}
      {/*
      <p style={{
        fontSize: 'clamp(18px, 2.8vw, 30px)',
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        margin: '20px auto'
      }}>
        BarakAllahoufikoum pour votre immense générosité. Chaque pierre compte !
      </p>
      */}
      {/* Deuxième citation */}
      {/*
      <p style={{
        fontSize: 'clamp(16px, 3vw, 30px)',
        fontWeight: 'bold',
        lineHeight: '1.6',
        color: '#333',
        textAlign: 'center',
        fontStyle: 'italic',
        maxWidth: '900px',
        margin: '15px auto',
        padding: '0 20px'
      }}>
        "Chaque don nous rapproche de notre future mosquée. Continuons cet élan de générosité, 
        pour nous et les générations futures !"
      </p>
      */}
      {/* 🎯 MESSAGE QUI CHANGE TOUTES LES 20 SECONDES (Français ↔ Arabe) */}
      <div style={{
        backgroundColor: '#e8dcc8',
        borderLeft: '5px solid #4caf50',
        borderRight: '5px solid #4caf50',
        padding: '15px 25px',
        margin: '30px auto',
        maxWidth: '700px',
        textAlign: 'center',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <p style={{
          fontSize: 'clamp(18px, 3.5vw, 24px)',
          fontWeight: 'bold',
          color: '#2c3e2f',
          direction: messages[indexMessage].langue === 'arabe' ? 'rtl' : 'ltr',
          //fontFamily: messages[indexMessage].langue === 'arabe' ? 'Aref Ruqaa, Amiri, serif' : 'Arial, sans-serif'
          fontFamily: 'Aref Ruqaa, Amiri, serif'
        }}>
          {messages[indexMessage].texte}
        </p>
        <p style={{
          fontSize: '12px',
          color: '#888',
          marginTop: '5px'
        }}>
          {/*🕋 Message change automatiquement • 20 secondes*/}
        </p>
      </div>

      
      <div>

        {/* Date islamique en français */}
<div style={{
  fontSize: 'clamp(18px, 4vw, 36px)',
  color: '#0e0c0c',
  fontWeight: 'bold',
  fontFamily: 'Traditional Arabic, Amiri, serif'
}}>
  {new Intl.DateTimeFormat('fr-u-ca-islamic', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date()).replace(' AH', '')}
</div>
</div>

      
      {/**=======================================*/}
      {/**Bloc des dons - Style islamique */}
      {/**=======================================*/}
      <div style={{
        backgroundColor: '#fff8ed',
        border: '3px solid #c4a86b',
        borderRadius: 'clamp(16px, 3vw, 29px)', // arrondi adaptatif
        padding: 'clamp(15px, 3vw, 30px)', // pading adaptatif
        margin: '30px auto',
        maxWidth: '700px',
        width: '100%', // modifié : 100% => 95%
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
        boxSizing: 'border-box'
      }}>
        
        {/* ========================================================== */}
        {/* ENFANT 1 : TITRE                                         */}
        {/* ========================================================== */}
        <h2 style={{
          fontSize: 'clamp(18px, 4vw, 28px)',
          color: '#2c3e2f',
          marginBottom: 'clamp(8px, 1.5vw, 15px)', // RAJOUTÉ : Marge adaptative
          fontFamily: 'Aref Ruqaa, Amiri, serif'
        }}>
             DONS COLLECTÉS - {`التَّبَرُّعَاتِ الَّتِي تَمَّ جَمْعُهَا`}

        </h2>

        {/* ========================================================== */}
        {/* ENFANT 2 : MONTANT                                        */}
        {/* ========================================================== */}
        <p style={{
          fontSize: 'clamp(38px, 10vw, 49px)',
          fontWeight: 'bold',
          color: '#2e7d32',
          //margin: '30px 0' // remplacé premier argu 30px par clamp(15px, 3vw, 30px 0)
          margin:'clamp(15px, 3vw, 30px 0) 0'
        }}>
          {donsCollectes.toLocaleString('fr-FR')} €
        </p>
        {/*<p style={{ fontSize: 'clamp(16px, 3vw, 18px)', color: '#555' }}>
          Objectif - الهدف : {objectif.toLocaleString('fr-FR')} €
        </p> */}

        {/* ========================================================== */}
        {/* ENFANT 3 : BARRE DE PROGRESSION    // height: '30px',
          //marginTop: '20px' = j'ai remplacé les deux lignes par deux lignes 417, 418                      */}
        {/* ========================================================== */}
        <div style={{
          backgroundColor: '#e0d5b9',
          borderRadius: '15px',
          height: 'clamp(25px, 4vw, 35px)',         // RAJOUTÉ : Hauteur adaptative
          marginTop: 'clamp(15px, 2vw, 25px)',      // RAJOUTÉ : Marge adaptative
          overflow: 'hidden'
        }}>
          <div style={{
            backgroundColor: '#4caf50',
            borderRadius: '15px',
            //height: '30px',
            height: 'clamp(25px, 4vw, 35px)',       // RAJOUTÉ : Hauteur adaptative
            width: `${pourcentage}%`,
            //transition: 'width 0.5s',
            transition: 'width 0.8s ease-in-out',   // RAJOUTÉ : Animation plus fluide
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            //fontSize: '30px'
            fontSize: 'clamp(14px, 2.5vw, 28px)'    // RAJOUTÉ : Taille du texte adaptative
          }}>
            {pourcentage.toFixed(0)}%
          </div>
        </div>
       {/* <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#2c3e2f' }}>
          {pourcentage.toFixed(1)}% de l'objectif atteint
        </p>*/}
      </div>


          {/* ===== HISTOGRAMMES VERTICAUX ===== */}
        <div style={{
          width: '100%',
          maxWidth: '800px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: '20px',
          height: '300px',
          padding: '10px 20px',
          backgroundColor: '#fff8ed',
          borderRadius: '15px',
          border: '2px solid #c4a86b'
        }}>

        {categories.map((cat) => {
        const pourcentage = cat.actif ? Math.min((cat.valeur / cat.objectif) * 100, 100) : 0;
    
    // Hauteur de la barre (max 250px)
        const hauteurBarre = cat.actif ? (pourcentage / 100) * 250 : 20;
    
    return (
      <div key={cat.id} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        height: '100%',
        justifyContent: 'flex-end',
        opacity: cat.actif ? 1 : 0.5
      }}>
        {/* Valeur au-dessus de la barre */}
        <div style={{
          fontSize: 'clamp(12px, 1.5vw, 16px)',
          fontWeight: 'bold',
          color: cat.actif ? '#2c3e2f' : '#9e9e9e',
          marginBottom: '5px'
        }}>
          {cat.actif ? `${cat.valeur.toLocaleString('fr-FR')}€` : '?'}
        </div>

        {/* Barre verticale */}
        <div style={{
          width: 'clamp(40px, 6vw, 80px)',
          height: `${hauteurBarre}px`,
          backgroundColor: cat.actif ? cat.couleur : '#e0e0e0',
          borderRadius: '8px 8px 0 0',
          transition: 'height 0.8s ease-in-out',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: 'clamp(10px, 1.2vw, 14px)',
          minHeight: '20px'
        }}>
          {cat.actif ? `${pourcentage.toFixed(0)}%` : '?'}
        </div>

        {/* Nom de la catégorie */}
        <div style={{
          fontSize: 'clamp(10px, 1.2vw, 14px)',
          fontWeight: 'bold',
          color: cat.actif ? '#2c3e2f' : '#9e9e9e',
          marginTop: '8px',
          textAlign: 'center'
        }}>
          {cat.nom}
        </div>

        {/* Objectif */}
        <div style={{
          fontSize: 'clamp(8px, 1vw, 12px)',
          color: '#999',
          marginTop: '2px'
        }}>
          {cat.actif ? `Obj: ${cat.objectif.toLocaleString('fr-FR')}€` : 'En attente'}
        </div>
      </div>
    );
  })}
</div>


      {/* Bas de page */}
      <p style={{
        fontSize: '16px',
        color: '#777',
        textAlign: 'center',
        marginTop: '40px',
        paddingBottom: '20px'
      }}>
        {/*💚 Dons pour notre nouvelle Mosquée - التبرعات لمسجدنا الجديد 💚*/}
      </p>
      
    </div>
  );
  
}

export default App;