/*
import Header from './components/Header'
import TAWBA from './assets/TAWBA.png'
import { useState } from 'react'

function App() {
  const titre =""; // Tu peux changer cette variable dynamiquement
  
 
  return (
    <div>
      <Header TAWBA={titre} />
      <div>
        <img src={TAWBA} alt="Mosquée" width={1000} />
        <h2>{titre}</h2>
        <p> Dons pour notre nouveau Mosquée</p>
      </div>
    </div>
  )
}

export default App
*/
/*
import Header from './components/Header';
import TAWBA from './assets/TAWBA.png'

function App() {
  // Tu changes juste ce chiffre manuellement toutes les 3-4 jours 👇
  const donsCollectes = 154750; // en euros
  const objectif = 500000; // en euros
  const pourcentage = (donsCollectes / objectif) * 100;

  return (
    
    
    <div style={{ padding: '20px' }}>
      <Header nomMosquee="Mosquée Tawba" />
      <img src={TAWBA} alt="Mosquée" width={1000} />
      
      <h2>PROJET DE CONSTRUCTION DE NOTRE NOUVELLE MOSQUÉE</h2>
      
      <p>
        "Ensemble, continuons à bâtir notre maison d'ici-bas pour préparer notre demeure de l'au-delà. 
        Vos dons font grandir ce noble projet !"
      </p>
      
      <p>BarakAllahoufikoum pour votre immense générosité. Chaque pierre compte !</p>
      
      <p>
        "Chaque don nous rapproche de notre future mosquée. Continuons cet élan de générosité, 
        pour nous et les générations futures !"
      </p>
      
      {/* PETIT ESPACE POUR LES DONS - Bien visible 
      
      <div style={{
        backgroundColor: '#fff',
        border: '2px solid #1a472a',
        borderRadius: '15px',
        padding: '20px',
        margin: '30px auto',
        maxWidth: '400px',
        textAlign: 'center',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ color: '#1a472a', marginBottom: '15px' }}> DONS COLLECTÉS</h3>
        <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2e7d32', margin: '10px 0' }}>
          {donsCollectes.toLocaleString('fr-FR')} €
        </p>
        <p>Objectif : {objectif.toLocaleString('fr-FR')} €</p>
        <div style={{
          backgroundColor: '#e0e0e0',
          borderRadius: '10px',
          height: '20px',
          marginTop: '15px'
        }}>
          <div style={{
            backgroundColor: '#4caf50',
            borderRadius: '10px',
            height: '20px',
            width: `${pourcentage}%`,
            transition: 'width 0.5s'
          }}></div>
        </div>
        <p style={{ marginTop: '10px', fontWeight: 'bold' }}>
          {pourcentage.toFixed(1)}% atteint
        </p>
      </div>
      
      <h3>Dons pour notre nouvelle Mosquée</h3>
    </div>
  );
}

export default App;*/

import { useState, useEffect } from 'react';
import Header from './components/Header';
import FullscreenButton from './components/Fullscreen';

function App() {
  const donsCollectes = 275545.76;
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
      
      {/* En-tête avec le nom de la mosquée */}
      <Header nomMosquee="🕌 Mosquée Tawba - مسجد توبة" />

      
      {/* Heure en haut à droite (style télé) */}

      {/* Dans un premier temps j'aiutilisé directement fontSize mais Sur téléphone, 36px est trop grand 
      et prend trop de place. clamp() adapte la taille */}

      {/* ==== Premier bloc que j'ai creé indipendament de la date =========

      <div style={{//position: 'fixed', {/*j'ai supprimé les trois ligne pour les remplacer par autre 
        // ligne qui pemet d'avoir lhure a droite et scroll avec l'ecran}
        
        //top: '20px',
        //right: '50px',
        alignSelf: 'flex-end',    // ← AJOUTÉ : aligne à droite <- AVEC c'est deux ligne permettent de scroller 
        marginRight: '30px',      // ← AJOUTÉ : marge à droite
        fontWeight: 'bold',
        fontSize: 'clamp( 18px, 3.6vw, 38px)',
        color: '#5a7c5e',
        fontFamily: 'monospace'
      }}>
        {heureActuelle.toLocaleTimeString('fr-FR')}  
      </div> 
      */}

      {/* date en haut à gauchee (style télé) */}

      {/*======= Premier bloc que j'ai crée pour la date indipendament de l'heur=======
      <div style={{
        //position: 'fixed',
        //top: '20px',
        //left: '30px',
        fontWeight: 'bold',
        alignSelf: 'flex-start',    // ← AJOUTÉ : aligne à gauche
        marginLeft: '30px',       // ← AJOUTÉ : marge à gauche
        marginTop: '10px',
        fontSize: 'clamp( 18px, 3.6vw, 38px)',
        color: '#5a7c5e',
        fontFamily: 'monospace'
      }}>
        {new Intl.DateTimeFormat('fr-FR',
        {
          day : 'numeric',
          month : 'long',
          year : 'numeric'
        }).format(heureActuelle)
        }

       {/* {heureActuelle.toLocaleDateString('fr-FR')} = cette forme me donne juste j/m/a mais avec cette forme que je vais utiliser 
       va me donner j m a = plus lisible et plus esthétique}
       
      </div> 
*/}

{/* Dans un second temps j'ai décidé de regrouper la date et l'heur
 dans un mem bloc pour assurer leur alignement et pour la lisibilité*/}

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

      {/* BarakAllahoufikoum */}
      <p style={{
        fontSize: 'clamp(18px, 2.8vw, 30px)',
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        margin: '20px auto'
      }}>
        BarakAllahoufikoum pour votre immense générosité. Chaque pierre compte !
      </p>

      {/* Deuxième citation */}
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