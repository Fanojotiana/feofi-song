import React, { useState, useEffect } from 'react';
import { Search, Plus, X, ChevronLeft, Music, Edit2, Trash2, Lock, LogOut, Home, Settings } from 'lucide-react';
import logoSLK from "./assets/logoSLK.png";
const ChurchSongbook = () => {
  const [songs, setSongs] = useState([]);
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'songs', 'admin', 'songDetail'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSong, setSelectedSong] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [newSong, setNewSong] = useState({
    title: '',
    lyrics: '',
    author: '',
    category: ''
  });

  // Configuration de la communauté (à personnaliser)
  const communityInfo = {
    name: "SLK FeoFi Bemasoandro Itaosy",
    logo: logoSLK, // Vous pouvez remplacer par une URL d'image
    description: "Recueil de chants de louange et d'adoration",
    adminPassword: "password"
  };

  // Chants d'exemple
  const exampleSongs = [
    {
      id: 1,
      title: "Alléluia, Gloire à Dieu",
      lyrics: `Alléluia, gloire à Dieu
Alléluia, son amour est merveilleux
Il nous a sauvés par son sacrifice
Alléluia, rendons-lui justice

Refrain:
Chantons, chantons sa grandeur
Il a guéri notre cœur
Élevons nos voix vers le ciel
Pour notre Dieu éternel`,
      author: "Traditionnel",
      category: "Louange"
    },
    {
      id: 2,
      title: "Mon Dieu est Fidèle",
      lyrics: `Mon Dieu est fidèle, il ne change pas
Sa parole reste, elle ne passe pas
Dans la joie ou l'épreuve, il est toujours là
Mon Dieu est fidèle, je crois en toi

Il a promis de ne jamais m'abandonner
Dans sa main forte, je peux me confier
Jour après jour, sa grâce me suffit
Mon Dieu est fidèle, béni soit son nom`,
      author: "Communauté",
      category: "Adoration"
    },
    {
      id: 3,
      title: "Jésus, Tu es Ma Lumière",
      lyrics: `Jésus, tu es ma lumière
Dans les ténèbres, tu m'éclaires
Tu es le chemin, la vérité, la vie
En toi seul, je trouve l'abri

Refrain:
Guide mes pas chaque jour
Remplis mon cœur de ton amour
Que ta présence soit mon trésor
Jésus, je t'aime encore et encore`,
      author: "Communauté",
      category: "Prière"
    }
  ];

  useEffect(() => {
    const savedSongs = localStorage.getItem('churchSongs');
    if (savedSongs) {
      setSongs(JSON.parse(savedSongs));
    } else {
      setSongs(exampleSongs);
      localStorage.setItem('churchSongs', JSON.stringify(exampleSongs));
    }
  }, []);

  const saveSongs = (updatedSongs) => {
    setSongs(updatedSongs);
    localStorage.setItem('churchSongs', JSON.stringify(updatedSongs));
  };

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.lyrics.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdminLogin = () => {
    if (password === communityInfo.adminPassword) {
      setIsAdmin(true);
      setCurrentPage('admin');
      setPassword('');
    } else {
      alert('Mot de passe incorrect');
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setCurrentPage('home');
  };

  const handleAddSong = () => {
    if (newSong.title && newSong.lyrics) {
      const songToAdd = {
        ...newSong,
        id: Date.now()
      };
      const updatedSongs = [...songs, songToAdd];
      saveSongs(updatedSongs);
      setNewSong({ title: '', lyrics: '', author: '', category: '' });
      setShowAddForm(false);
    }
  };

  const handleEditSong = () => {
    const updatedSongs = songs.map(song =>
      song.id === selectedSong.id ? selectedSong : song
    );
    saveSongs(updatedSongs);
    setEditMode(false);
    setCurrentPage('admin');
    setSelectedSong(null);
  };

  const handleDeleteSong = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce chant ?')) {
      const updatedSongs = songs.filter(song => song.id !== id);
      saveSongs(updatedSongs);
      setSelectedSong(null);
      setCurrentPage('admin');
    }
  };

  // PAGE D'ACCUEIL
  if (currentPage === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          <div className="text-7xl mb-6"></div>
          <img
  src={communityInfo.logo}
  alt={communityInfo.name}
  className="w-24 h-24 mx-auto mb-6 object-contain"
/>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {communityInfo.name}
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            {communityInfo.description}
          </p>
          
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentPage('songs')}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-3"
            >
              <Music className="w-6 h-6" />
              Voir les chants
            </button>
            
            <button
              onClick={() => setCurrentPage('adminLogin')}
              className="bg-gray-100 text-gray-700 py-4 px-6 rounded-xl text-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-3"
            >
              <Lock className="w-5 h-5" />
              Admin
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200">
            <p className="text-gray-500 text-sm">
              Total: {songs.length} chants disponibles
            </p>
          </div>
        </div>
      </div>
    );
  }

  // PAGE DE CONNEXION ADMIN
  if (currentPage === 'adminLogin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
            Retour
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              Connexion Administrateur
            </h2>
          </div>

          <div className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
              placeholder="Mot de passe"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            
            <button
              onClick={handleAdminLogin}
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Se connecter
            </button>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Le mot de passe par défaut est "admin123". 
              Pensez à le changer dans le code source !
            </p>
          </div>
        </div>
      </div>
    );
  }

  // PAGE ADMIN - GESTION DES CHANTS
  if (currentPage === 'admin' && !showAddForm && !selectedSong) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-4xl mx-auto">
          {/* En-tête Admin */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Settings className="w-8 h-8 text-purple-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">Administration</h1>
                  <p className="text-gray-600">Gestion des chants</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage('home')}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  <Home className="w-5 h-5" />
                  Accueil
                </button>
                <button
                  onClick={handleAdminLogout}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <LogOut className="w-5 h-5" />
                  Déconnexion
                </button>
              </div>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un chant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Bouton Ajouter */}
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full bg-purple-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 mb-6 hover:bg-purple-700 transition"
          >
            <Plus className="w-5 h-5" />
            Ajouter un nouveau chant
          </button>

          {/* Liste des chants */}
          <div className="space-y-3">
            {filteredSongs.map(song => (
              <div
                key={song.id}
                className="bg-white rounded-lg shadow hover:shadow-md transition p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">
                      {song.title}
                    </h3>
                    <div className="flex gap-3 text-sm text-gray-600">
                      {song.author && <span>• {song.author}</span>}
                      {song.category && (
                        <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">
                          {song.category}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedSong(song);
                        setEditMode(true);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteSong(song.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // FORMULAIRE AJOUT/MODIFICATION CHANT (ADMIN)
  if ((currentPage === 'admin' && showAddForm) || (selectedSong && editMode)) {
    const isEditing = selectedSong && editMode;
    const currentSong = isEditing ? selectedSong : newSong;
    const setCurrentSong = isEditing ? setSelectedSong : setNewSong;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {isEditing ? 'Modifier le chant' : 'Nouveau chant'}
            </h2>
            <button
              onClick={() => {
                setShowAddForm(false);
                setSelectedSong(null);
                setEditMode(false);
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Titre du chant *
              </label>
              <input
                type="text"
                value={currentSong.title}
                onChange={(e) => setCurrentSong({ ...currentSong, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: Alléluia, Gloire à Dieu"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Auteur
              </label>
              <input
                type="text"
                value={currentSong.author}
                onChange={(e) => setCurrentSong({ ...currentSong, author: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: Communauté, Traditionnel"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Catégorie
              </label>
              <input
                type="text"
                value={currentSong.category}
                onChange={(e) => setCurrentSong({ ...currentSong, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: Louange, Adoration, Prière"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Paroles *
              </label>
              <textarea
                value={currentSong.lyrics}
                onChange={(e) => setCurrentSong({ ...currentSong, lyrics: e.target.value })}
                rows="12"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="Saisissez les paroles du chant..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={isEditing ? handleEditSong : handleAddSong}
                disabled={!currentSong.title || !currentSong.lyrics}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {isEditing ? 'Enregistrer les modifications' : 'Ajouter le chant'}
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setSelectedSong(null);
                  setEditMode(false);
                }}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PAGE LISTE DES CHANTS (PUBLIC)
  if (currentPage === 'songs' && !selectedSong) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-4xl mx-auto">
          {/* En-tête */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Music className="w-8 h-8 text-purple-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">Recueil de Chants</h1>
                  <p className="text-gray-600">{communityInfo.name}</p>
                </div>
              </div>
              <button
                onClick={() => setCurrentPage('home')}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
              >
                <Home className="w-5 h-5" />
                Accueil
              </button>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un chant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Liste des chants */}
          <div className="space-y-3">
            {filteredSongs.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                Aucun chant trouvé
              </div>
            ) : (
              filteredSongs.map(song => (
                <div
                  key={song.id}
                  onClick={() => setSelectedSong(song)}
                  className="bg-white rounded-lg shadow hover:shadow-md transition cursor-pointer p-4"
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    {song.title}
                  </h3>
                  <div className="flex gap-3 text-sm text-gray-600">
                    {song.author && <span>• {song.author}</span>}
                    {song.category && (
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        {song.category}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // PAGE DÉTAIL D'UN CHANT (PUBLIC)
  if (selectedSong && !editMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => {
                setSelectedSong(null);
                if (!isAdmin) setCurrentPage('songs');
              }}
              className="flex items-center gap-2 text-purple-600 hover:text-purple-700"
            >
              <ChevronLeft className="w-5 h-5" />
              Retour
            </button>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            {selectedSong.title}
          </h1>
          <div className="flex gap-3 mb-6">
            {selectedSong.author && (
              <span className="text-gray-600">• {selectedSong.author}</span>
            )}
            {selectedSong.category && (
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                {selectedSong.category}
              </span>
            )}
          </div>
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-lg leading-relaxed text-gray-700">
              {selectedSong.lyrics}
            </pre>
          </div>
        </div>
      </div>
    );
  }
};

export default ChurchSongbook;