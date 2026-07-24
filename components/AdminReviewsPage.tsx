import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dish, Review, ReviewAdminReply } from './data';
import StarRating from './StarRating';
import WhatsAppIcon from './icons/WhatsAppIcon';
import TrashIcon from './icons/TrashIcon';

interface AdminReviewsPageProps {
    dishes: Dish[];
    onUpdateDishes: (dishes: Dish[], message: string) => void;
    showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

const REPLY_TEMPLATES = [
    "Merci infiniment pour vos mots chaleureux ! Toute l'équipe du DigitRestau est ravie de vous avoir régalé.",
    "Merci pour votre avis ! Votre satisfaction est notre priorité au quotidien.",
    "Un grand merci ! La prochaine fois, nous serons heureux de vous faire découvrir nos nouveautés !",
    "Nous prenons bien en compte vos remarques pour améliorer encore la qualité de nos plats. Merci de votre retour !"
];

const AdminReviewsPage: React.FC<AdminReviewsPageProps> = ({ dishes, onUpdateDishes, showNotification }) => {
    const [selectedRating, setSelectedRating] = useState<number | 'all'>('all');
    const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'replied'>('all');
    const [selectedDishId, setSelectedDishId] = useState<string>('all');

    // Modal ou zone d'édition de réponse
    const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
    const [replyText, setReplyText] = useState<string>('');

    // Extraire tous les avis liés aux plats
    const allReviews: { review: Review; dish: Dish }[] = [];
    dishes.forEach(dish => {
        if (dish.reviews && dish.reviews.length > 0) {
            dish.reviews.forEach(r => {
                allReviews.push({ review: { ...r, dishId: dish.id, dishName: dish.name }, dish });
            });
        }
    });

    // Statistiques
    const totalReviews = allReviews.length;
    const avgRating = totalReviews > 0 
        ? (allReviews.reduce((sum, item) => sum + item.review.rating, 0) / totalReviews).toFixed(1)
        : '5.0';
    const repliedCount = allReviews.filter(i => i.review.adminReply).length;
    const pendingCount = totalReviews - repliedCount;

    // Filtrage
    const filteredReviews = allReviews.filter(({ review, dish }) => {
        if (selectedRating !== 'all' && review.rating !== selectedRating) return false;
        if (selectedDishId !== 'all' && dish.id !== selectedDishId) return false;
        if (filterStatus === 'pending' && review.adminReply) return false;
        if (filterStatus === 'replied' && !review.adminReply) return false;
        return true;
    });

    // Soumettre une réponse admin
    const handleSaveReply = (dishId: string, reviewId: string) => {
        if (!replyText.trim()) {
            showNotification("Le texte de la réponse ne peut pas être vide.", "error");
            return;
        }

        const newReply: ReviewAdminReply = {
            text: replyText.trim(),
            date: new Date().toISOString().split('T')[0],
            adminName: 'Direction DigitRestau'
        };

        const updatedDishes = dishes.map(dish => {
            if (dish.id === dishId && dish.reviews) {
                const updatedReviews = dish.reviews.map(rev => {
                    if (rev.id === reviewId) {
                        return { ...rev, adminReply: newReply };
                    }
                    return rev;
                });
                return { ...dish, reviews: updatedReviews };
            }
            return dish;
        });

        onUpdateDishes(updatedDishes, "Réponse officielle publiée avec succès !");
        setReplyingReviewId(null);
        setReplyText('');
    };

    // Supprimer une réponse admin
    const handleDeleteReply = (dishId: string, reviewId: string) => {
        const updatedDishes = dishes.map(dish => {
            if (dish.id === dishId && dish.reviews) {
                const updatedReviews = dish.reviews.map(rev => {
                    if (rev.id === reviewId) {
                        const { adminReply, ...rest } = rev;
                        return rest;
                    }
                    return rev;
                });
                return { ...dish, reviews: updatedReviews };
            }
            return dish;
        });

        onUpdateDishes(updatedDishes, "Réponse supprimée.");
    };

    // Supprimer totalement l'avis
    const handleDeleteReview = (dishId: string, reviewId: string) => {
        const updatedDishes = dishes.map(dish => {
            if (dish.id === dishId && dish.reviews) {
                return { ...dish, reviews: dish.reviews.filter(r => r.id !== reviewId) };
            }
            return dish;
        });

        onUpdateDishes(updatedDishes, "Avis client supprimé.");
    };

    return (
        <div className="p-6 sm:p-8 space-y-8 bg-stone-50 dark:bg-stone-950 min-h-screen">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-3">
                        <span className="p-2 bg-amber-500/10 text-amber-500 rounded-2xl">⭐</span>
                        Gestion des Avis Clients
                    </h1>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">
                        Consultez et répondez aux avis des clients pour valoriser votre restaurant.
                    </p>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-2xl font-bold">
                        ⭐
                    </div>
                    <div>
                        <p className="text-2xl font-black text-stone-900 dark:text-stone-100">{avgRating} / 5</p>
                        <p className="text-xs text-stone-500 font-medium">Note Moyenne</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center text-2xl font-bold">
                        💬
                    </div>
                    <div>
                        <p className="text-2xl font-black text-stone-900 dark:text-stone-100">{totalReviews}</p>
                        <p className="text-xs text-stone-500 font-medium">Avis Totaux</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-2xl font-bold">
                        ✅
                    </div>
                    <div>
                        <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{repliedCount}</p>
                        <p className="text-xs text-stone-500 font-medium">Réponses Publiées</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-2xl font-bold">
                        ⏳
                    </div>
                    <div>
                        <p className="text-2xl font-black text-orange-600 dark:text-orange-400">{pendingCount}</p>
                        <p className="text-xs text-stone-500 font-medium">En attente de réponse</p>
                    </div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs flex flex-wrap gap-4 items-center justify-between">
                
                {/* Note Rating Tabs */}
                <div className="flex flex-wrap items-center gap-1.5">
                    <button
                        onClick={() => setSelectedRating('all')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                            selectedRating === 'all' 
                            ? 'bg-amber-500 text-stone-900 shadow-sm' 
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
                        }`}
                    >
                        Toutes les notes
                    </button>
                    {[5, 4, 3, 2, 1].map(stars => (
                        <button
                            key={stars}
                            onClick={() => setSelectedRating(stars)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
                                selectedRating === stars 
                                ? 'bg-amber-500 text-stone-900 shadow-sm' 
                                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
                            }`}
                        >
                            <span>{stars}</span>
                            <span>⭐</span>
                        </button>
                    ))}
                </div>

                {/* Status & Dish Selectors */}
                <div className="flex flex-wrap items-center gap-3">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as any)}
                        className="bg-stone-100 dark:bg-stone-800 border-none rounded-xl px-3 py-2 text-xs font-bold text-stone-800 dark:text-stone-200 outline-none"
                    >
                        <option value="all">Tous les statuts</option>
                        <option value="pending">⏳ Sans réponse Admin</option>
                        <option value="replied">✅ Avec réponse Admin</option>
                    </select>

                    <select
                        value={selectedDishId}
                        onChange={(e) => setSelectedDishId(e.target.value)}
                        className="bg-stone-100 dark:bg-stone-800 border-none rounded-xl px-3 py-2 text-xs font-bold text-stone-800 dark:text-stone-200 outline-none max-w-[200px] truncate"
                    >
                        <option value="all">Tous les plats</option>
                        {dishes.map(d => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
                {filteredReviews.length === 0 ? (
                    <div className="bg-white dark:bg-stone-900 rounded-2xl p-12 text-center border border-stone-200 dark:border-stone-800">
                        <span className="text-4xl mb-3 block">💬</span>
                        <p className="text-stone-500 font-medium text-sm">Aucun avis ne correspond à vos filtres actuels.</p>
                    </div>
                ) : (
                    filteredReviews.map(({ review, dish }) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-stone-900 p-6 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-4"
                        >
                            {/* Review Top row */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-stone-100 dark:border-stone-800">
                                <div className="flex items-center gap-3">
                                    <img 
                                        src={dish.imageUrl} 
                                        alt={dish.name}
                                        className="w-12 h-12 rounded-2xl object-cover border border-amber-300 shadow-xs"
                                    />
                                    <div>
                                        <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm">{dish.name}</h4>
                                        <p className="text-xs text-stone-400">Catégorie: {dish.category}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <StarRating rating={review.rating} size="sm" />
                                    <span className="text-xs text-stone-400">({review.date})</span>
                                </div>
                            </div>

                            {/* Client Comment */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <p className="font-bold text-stone-900 dark:text-stone-100 text-sm flex items-center gap-2">
                                        <span>👤 {review.userName}</span>
                                    </p>
                                    <div className="flex items-center gap-2">
                                        {review.userPhone && (
                                            <a
                                                href={`https://wa.me/${review.userPhone.replace(/[^0-9]/g, '')}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
                                            >
                                                <WhatsAppIcon className="w-3.5 h-3.5" />
                                                <span>Contacter</span>
                                            </a>
                                        )}
                                        <button
                                            onClick={() => handleDeleteReview(dish.id, review.id)}
                                            className="p-1.5 rounded-lg hover:bg-red-50 text-stone-400 hover:text-red-600 transition"
                                            title="Supprimer l'avis"
                                        >
                                            <TrashIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed bg-stone-50 dark:bg-stone-950 p-3.5 rounded-2xl border border-stone-100 dark:border-stone-800/80">
                                    "{review.comment}"
                                </p>
                            </div>

                            {/* Official Admin Reply Section */}
                            {review.adminReply ? (
                                <div className="bg-amber-50/70 dark:bg-stone-950 p-4 rounded-2xl border border-amber-200 dark:border-stone-800 space-y-2 ml-4 sm:ml-8 relative">
                                    <div className="flex justify-between items-center">
                                        <p className="text-xs font-bold text-amber-900 dark:text-amber-400 flex items-center gap-1.5">
                                            <span>👑</span> Réponse Officielle de la Direction ({review.adminReply.adminName})
                                        </p>
                                        <div className="flex items-center gap-2 text-xs">
                                            <span className="text-stone-400">{review.adminReply.date}</span>
                                            <button
                                                onClick={() => {
                                                    setReplyingReviewId(review.id);
                                                    setReplyText(review.adminReply?.text || '');
                                                }}
                                                className="text-amber-700 dark:text-amber-400 hover:underline font-bold"
                                            >
                                                Modifier
                                            </button>
                                            <button
                                                onClick={() => handleDeleteReply(dish.id, review.id)}
                                                className="text-red-600 hover:underline font-bold"
                                            >
                                                Supprimer
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-xs text-stone-800 dark:text-stone-200 italic font-sans leading-relaxed">
                                        "{review.adminReply.text}"
                                    </p>
                                </div>
                            ) : (
                                <div className="ml-4 sm:ml-8">
                                    {replyingReviewId === review.id ? (
                                        <div className="bg-stone-50 dark:bg-stone-950 p-4 rounded-2xl border border-amber-300 dark:border-stone-700 space-y-3 animate-fade-in">
                                            <p className="text-xs font-bold text-amber-600">✍️ Rédiger une réponse officielle :</p>
                                            
                                            {/* Predefined templates */}
                                            <div className="flex flex-wrap gap-1.5">
                                                {REPLY_TEMPLATES.map((tmpl, idx) => (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() => setReplyText(tmpl)}
                                                        className="text-[10px] bg-white dark:bg-stone-900 hover:bg-amber-100 text-stone-700 dark:text-stone-300 px-2.5 py-1 rounded-full border border-stone-200 dark:border-stone-800 text-left transition"
                                                    >
                                                        + Modèle {idx + 1}
                                                    </button>
                                                ))}
                                            </div>

                                            <textarea
                                                value={replyText}
                                                onChange={(e) => setReplyText(e.target.value)}
                                                placeholder="Ex: Merci pour votre retour chaleureux ! Nous serons très heureux de vous revoir..."
                                                rows={2}
                                                className="w-full bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs p-3 rounded-xl border border-stone-300 dark:border-stone-700 outline-none focus:border-amber-500"
                                            />

                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => setReplyingReviewId(null)}
                                                    className="px-3 py-1.5 rounded-xl bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-bold"
                                                >
                                                    Annuler
                                                </button>
                                                <button
                                                    onClick={() => handleSaveReply(dish.id, review.id)}
                                                    className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-900 text-xs font-bold shadow-sm"
                                                >
                                                    Publier la réponse
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => {
                                                setReplyingReviewId(review.id);
                                                setReplyText('');
                                            }}
                                            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1.5"
                                        >
                                            <span>✍️ Répondre officiellement à {review.userName}</span>
                                        </button>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default AdminReviewsPage;
