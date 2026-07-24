
import { supabase } from './supabaseClient';
import { initialDishes, Dish, Order, initialOrders, Box, initialBoxes, Settings, initialSettings, Review, LoyaltyReward, rewards as initialRewards, Driver, initialDrivers } from './data';

// --- Helper pour vérifier si Supabase est prêt ---
const isSupabaseActive = () => supabase !== null;

// --- PLATS (DISHES) ---

export const getDishes = async (): Promise<Dish[]> => {
    if (isSupabaseActive()) {
        try {
            const { data, error } = await supabase!.from('dishes').select('*');
            if (!error && data && data.length > 0) {
                const dbDishes = data.map((d: any) => ({
                    ...d,
                    reviews: typeof d.reviews === 'string' ? JSON.parse(d.reviews) : d.reviews || [],
                    tags: typeof d.tags === 'string' ? JSON.parse(d.tags) : d.tags || [],
                    allergens: typeof d.allergens === 'string' ? JSON.parse(d.allergens) : d.allergens || []
                }));
                localStorage.setItem('digitrestau_data_dishes', JSON.stringify(dbDishes));
                return dbDishes;
            }
        } catch (error) {
            console.warn("Erreur Supabase plats, bascule locale.", error);
        }
    }

    try {
        const localDishes = localStorage.getItem('digitrestau_data_dishes');
        if (localDishes) {
            return JSON.parse(localDishes);
        }
    } catch (e) { console.warn("Erreur lecture locale plats", e); }

    return initialDishes;
};

export const saveDishes = async (dishes: Dish[]): Promise<boolean> => {
    localStorage.setItem('digitrestau_data_dishes', JSON.stringify(dishes));
    if (!isSupabaseActive()) return true;

    try {
        const formattedDishes = dishes.map(d => ({
            ...d,
            reviews: JSON.stringify(d.reviews || []),
            tags: JSON.stringify(d.tags || []),
            allergens: JSON.stringify(d.allergens || [])
        }));
        await supabase!.from('dishes').upsert(formattedDishes);
        return true;
    } catch (error) { return true; }
};

export const resetDishesToDefaults = async (): Promise<Dish[]> => {
    localStorage.removeItem('digitrestau_data_dishes');
    await saveDishes(initialDishes);
    return initialDishes;
};

// --- RECOMPENSES (LOYALTY) ---

export const getRewards = async (): Promise<LoyaltyReward[]> => {
    if (isSupabaseActive()) {
        try {
            const { data, error } = await supabase!.from('rewards').select('*');
            if (!error && data && data.length > 0) {
                localStorage.setItem('digitrestau_data_rewards', JSON.stringify(data));
                return data;
            }
        } catch (e) {}
    }

    try {
        const localRewards = localStorage.getItem('digitrestau_data_rewards');
        if (localRewards) return JSON.parse(localRewards);
    } catch {}

    return initialRewards;
};

export const saveRewards = async (rewards: LoyaltyReward[]): Promise<boolean> => {
    localStorage.setItem('digitrestau_data_rewards', JSON.stringify(rewards));
    if (!isSupabaseActive()) return true;
    try {
        await supabase!.from('rewards').upsert(rewards);
        return true;
    } catch (e) { return true; }
};

// --- COMMANDES (ORDERS) ---

export const getOrders = async (): Promise<Order[]> => {
    if (isSupabaseActive()) {
        try {
            const { data, error } = await supabase!.from('orders').select('*').order('date', { ascending: false });
            if (!error && data && data.length > 0) {
                const dbOrders = data.map((o: any) => ({
                    ...o,
                    items: typeof o.items === 'string' ? JSON.parse(o.items) : o.items,
                    deliveryCoords: typeof o.deliveryCoords === 'string' ? JSON.parse(o.deliveryCoords) : o.deliveryCoords
                }));
                localStorage.setItem('digitrestau_data_orders', JSON.stringify(dbOrders));
                return dbOrders;
            }
        } catch (error) {}
    }

    try {
        const localOrders = localStorage.getItem('digitrestau_data_orders');
        if (localOrders) return JSON.parse(localOrders);
    } catch {}

    return initialOrders;
};

export const saveOrders = async (orders: Order[]): Promise<boolean> => {
    localStorage.setItem('digitrestau_data_orders', JSON.stringify(orders));
    if (!isSupabaseActive()) return true;
    try {
        const formattedOrders = orders.map(o => ({
            ...o,
            items: JSON.stringify(o.items),
            deliveryCoords: JSON.stringify(o.deliveryCoords)
        }));
        await supabase!.from('orders').upsert(formattedOrders);
        return true;
    } catch (error) { return true; }
};

export const createOrder = async (order: Order): Promise<boolean> => {
    const currentLocal = await getOrders();
    const newLocal = [order, ...currentLocal];
    localStorage.setItem('digitrestau_data_orders', JSON.stringify(newLocal));

    if (!isSupabaseActive()) return true;
    try {
        const formattedOrder = {
            ...order,
            items: JSON.stringify(order.items),
            deliveryCoords: JSON.stringify(order.deliveryCoords)
        };
        await supabase!.from('orders').insert(formattedOrder);
        return true;
    } catch (error) { return true; }
};

// --- BOXS ---

export const getBoxes = async (): Promise<Box[]> => {
    if (isSupabaseActive()) {
        try {
            const { data, error } = await supabase!.from('boxes').select('*');
            if (!error && data && data.length > 0) {
                localStorage.setItem('digitrestau_data_boxes', JSON.stringify(data));
                return data;
            }
        } catch (error) {}
    }

    try {
        const localBoxes = localStorage.getItem('digitrestau_data_boxes');
        if (localBoxes) return JSON.parse(localBoxes);
    } catch {}

    return initialBoxes;
};

export const saveBoxes = async (boxes: Box[]): Promise<boolean> => {
    localStorage.setItem('digitrestau_data_boxes', JSON.stringify(boxes));
    if (!isSupabaseActive()) return true;
    try {
        await supabase!.from('boxes').upsert(boxes);
    } catch(e) {}
    return true;
};

// --- PARAMÈTRES (SETTINGS) ---

export const getSettings = async (): Promise<Settings> => {
    if (isSupabaseActive()) {
        try {
            const { data, error } = await supabase!.from('settings').select('*').eq('id', 'main').single();
            if (!error && data) {
                const dbSettings = {
                    paymentMethods: typeof data.paymentMethods === 'string' ? JSON.parse(data.paymentMethods) : data.paymentMethods,
                    deliveryFees: typeof data.deliveryFees === 'string' ? JSON.parse(data.deliveryFees) : data.deliveryFees,
                    openingHours: typeof data.openingHours === 'string' ? JSON.parse(data.openingHours) : data.openingHours,
                    deliveryZones: typeof data.deliveryZones === 'string' ? JSON.parse(data.deliveryZones) : data.deliveryZones,
                };
                localStorage.setItem('digitrestau_data_settings', JSON.stringify(dbSettings));
                return dbSettings;
            }
        } catch (error) {}
    }

    try {
        const localSettings = localStorage.getItem('digitrestau_data_settings');
        if (localSettings) return JSON.parse(localSettings);
    } catch {}

    return initialSettings;
};

export const saveSettings = async (settings: Settings): Promise<boolean> => {
    localStorage.setItem('digitrestau_data_settings', JSON.stringify(settings));
    if (!isSupabaseActive()) return true;
    try {
        const formattedSettings = {
            id: 'main',
            paymentMethods: JSON.stringify(settings.paymentMethods),
            deliveryFees: JSON.stringify(settings.deliveryFees),
            openingHours: JSON.stringify(settings.openingHours),
            deliveryZones: JSON.stringify(settings.deliveryZones)
        };
        await supabase!.from('settings').upsert(formattedSettings);
        return true;
    } catch (error) { return true; }
};

// --- LIVREURS (DRIVERS) ---

export const getDrivers = async (): Promise<Driver[]> => {
    if (isSupabaseActive()) {
        try {
            const { data, error } = await supabase!.from('drivers').select('*');
            if (!error && data && data.length > 0) {
                localStorage.setItem('digitrestau_data_drivers', JSON.stringify(data));
                return data;
            }
        } catch (error) {
            console.warn("Erreur Supabase livreurs, bascule locale.", error);
        }
    }

    try {
        const localDrivers = localStorage.getItem('digitrestau_data_drivers');
        if (localDrivers) {
            return JSON.parse(localDrivers);
        }
    } catch (e) { console.warn("Erreur lecture locale livreurs", e); }

    return initialDrivers;
};

export const saveDrivers = async (drivers: Driver[]): Promise<boolean> => {
    localStorage.setItem('digitrestau_data_drivers', JSON.stringify(drivers));
    if (!isSupabaseActive()) return true;

    try {
        await supabase!.from('drivers').upsert(drivers, { onConflict: 'id' });
        return true;
    } catch (error) { return true; }
};

export const resetDriversToDefaults = async (): Promise<Driver[]> => {
    localStorage.removeItem('digitrestau_data_drivers');
    await saveDrivers(initialDrivers);
    return initialDrivers;
};

// --- AUTHENTIFICATION ---

export const authSignIn = async (email: string, password: string) => {
    if (!isSupabaseActive()) throw new Error("Supabase non configuré.");
    const { data, error } = await supabase!.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
}

export const authSignUp = async (email: string, password: string, metaData: any) => {
    if (!isSupabaseActive()) throw new Error("Supabase non configuré.");
    const { data, error } = await supabase!.auth.signUp({
        email,
        password,
        options: { data: metaData }
    });
    if (error) throw error;
    return data;
}

export const authUpdateUser = async (updates: { name?: string; phone?: string; avatarUrl?: string; isAdmin?: boolean }) => {
    if (updates.avatarUrl) {
        localStorage.setItem('digitrestau_admin_avatar', updates.avatarUrl);
    }
    if (!isSupabaseActive()) return { data: { user: { user_metadata: updates } }, error: null };
    
    try {
        const { data: { session }, error: sessionError } = await supabase!.auth.getSession();
        if (sessionError || !session) return { data: { user: { user_metadata: updates } }, error: null };

        const { data, error } = await supabase!.auth.updateUser({ data: updates });
        if (error) throw error;
        return data;
    } catch (e) {
        return { data: { user: { user_metadata: updates } }, error: null };
    }
};

export const authSignOut = async () => {
    if (!isSupabaseActive()) return;
    try { await supabase!.auth.signOut(); } catch(e) {}
}

export const authGetUser = async () => {
    if (!isSupabaseActive()) return null;
    try {
        const { data: { user }, error } = await supabase!.auth.getUser();
        if(error) throw error;
        return user;
    } catch (e) { return null; }
}

// --- SYNCHRONISATION AUTOMATIQUE DU MODE HORS-LIGNE ---
export const syncOfflineDataWithSupabase = async () => {
    if (!isSupabaseActive() || typeof window === 'undefined' || !navigator.onLine) return;
    try {
        console.log("⚡ Synchronisation du mode hors-ligne avec Supabase...");
        
        // Sync Local Orders to Supabase
        const localOrdersRaw = localStorage.getItem('digitrestau_data_orders');
        if (localOrdersRaw) {
            const localOrders: Order[] = JSON.parse(localOrdersRaw);
            const formattedOrders = localOrders.map(o => ({
                ...o,
                items: typeof o.items === 'string' ? o.items : JSON.stringify(o.items),
                deliveryCoords: typeof o.deliveryCoords === 'string' ? o.deliveryCoords : JSON.stringify(o.deliveryCoords)
            }));
            await supabase!.from('orders').upsert(formattedOrders, { onConflict: 'id' });
        }

        // Sync Local Dishes
        const localDishesRaw = localStorage.getItem('digitrestau_data_dishes');
        if (localDishesRaw) {
            const localDishes: Dish[] = JSON.parse(localDishesRaw);
            const formattedDishes = localDishes.map(d => ({
                ...d,
                reviews: typeof d.reviews === 'string' ? d.reviews : JSON.stringify(d.reviews || []),
                tags: typeof d.tags === 'string' ? d.tags : JSON.stringify(d.tags || []),
                allergens: typeof d.allergens === 'string' ? d.allergens : JSON.stringify(d.allergens || [])
            }));
            await supabase!.from('dishes').upsert(formattedDishes, { onConflict: 'id' });
        }

        // Sync Local Drivers
        const localDriversRaw = localStorage.getItem('digitrestau_data_drivers');
        if (localDriversRaw) {
            const localDrivers: Driver[] = JSON.parse(localDriversRaw);
            await supabase!.from('drivers').upsert(localDrivers, { onConflict: 'id' });
        }

        console.log("✓ Données hors-ligne synchronisées avec succès !");
    } catch (e) {
        console.warn("Échec de la synchronisation hors-ligne:", e);
    }
};

if (typeof window !== 'undefined') {
    window.addEventListener('online', () => {
        syncOfflineDataWithSupabase();
    });
}

