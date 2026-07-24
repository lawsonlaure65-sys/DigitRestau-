
export interface ReviewAdminReply {
    text: string;
    date: string;
    adminName: string;
}

export interface Review {
    id: string;
    dishId?: string;
    dishName?: string;
    userId: string;
    userName: string;
    userPhone?: string;
    rating: number; // 1 to 5
    comment: string;
    date: string;
    adminReply?: ReviewAdminReply;
    isApproved?: boolean;
    isFeatured?: boolean;
}

export interface User {
    id: string;
    name: string;
    phone: string;
    email?: string;
    points?: number;
    avatarUrl?: string;
    isAdmin?: boolean; // Nouveau champ pour le rôle Admin
}

export interface LoyaltyReward {
    id: string;
    name: string;
    cost: number;
    description: string;
    type: 'discount' | 'item';
}

export const rewards: LoyaltyReward[] = [
    { id: 'rw1', name: 'Jus Offert', cost: 50, description: 'Un jus de Bissap ou Gingembre frais.', type: 'item' },
    { id: 'rw2', name: 'Réduction 5%', cost: 100, description: '5% de remise sur votre prochaine commande.', type: 'discount' },
    { id: 'rw3', name: 'Plat Offert', cost: 500, description: 'Un plat au choix (max 3000 F).', type: 'item' },
    { id: 'rw4', name: 'Réduction 10%', cost: 800, description: '10% de remise sur votre prochaine commande.', type: 'discount' },
];

export interface Dish {
    id: string;
    name: string;
    category: string;
    price: number;
    imageUrl: string;
    description: string;
    reviews?: Review[];
    isDailySpecial?: boolean;
    tags?: string[]; // Ex: ['Épicé', 'Végétarien', 'Spécialité']
    allergens?: string[]; // Ex: ['Arachide', 'Gluten']
}

export interface CartItem extends Dish {
    quantity: number;
    specialInstructions?: string;
}


export interface Box {
    id: string;
    name: string;
    price: number;
    description: string;
    imageUrl?: string; // Ajout de l'image pour les boxs
}

export type OrderStatus = 'En attente' | 'Confirmée' | 'En préparation' | 'Prête' | 'En cours de livraison' | 'En route' | 'Livrée' | 'Annulée';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  specialInstructions?: string;
}

export interface OrderDriver {
    id: string;
    name: string;
    phone: string;
    vehicle: string;
    rating: number;
    avatarUrl?: string;
}

export type DriverStatus = 'Disponible' | 'En livraison' | 'En pause' | 'Inactif';

export interface Driver {
    id: string;
    name: string;
    phone: string;
    vehicle: string;
    plateNumber?: string;
    zone?: string;
    status: DriverStatus;
    avatarUrl?: string;
    rating: number;
    totalDeliveries: number;
    currentOrderId?: string;
    joinedDate?: string;
}

export const initialDrivers: Driver[] = [
    { 
        id: 'drv-1', 
        name: 'Ibrahim Oumarou', 
        phone: '+227 96 12 34 56', 
        vehicle: 'Moto TVS HLX 125', 
        plateNumber: 'NI-8492-A',
        zone: 'Plateau / Koira Kano',
        status: 'Disponible',
        rating: 4.9, 
        totalDeliveries: 142,
        joinedDate: '2024-01-15',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200' 
    },
    { 
        id: 'drv-2', 
        name: 'Sani Abdou', 
        phone: '+227 90 88 77 66', 
        vehicle: 'Tricycle Kargo 200', 
        plateNumber: 'NI-3012-B',
        zone: 'Lazaret / Harobanda',
        status: 'En livraison',
        currentOrderId: 'ORD-1002',
        rating: 4.8, 
        totalDeliveries: 98,
        joinedDate: '2024-02-01',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200' 
    },
    { 
        id: 'drv-3', 
        name: 'Mahamadou Harouna', 
        phone: '+227 92 11 22 33', 
        vehicle: 'Moto Yamaha Crux', 
        plateNumber: 'NI-9921-C',
        zone: 'Terminus / Yantala',
        status: 'Disponible',
        rating: 5.0, 
        totalDeliveries: 215,
        joinedDate: '2023-11-10',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200' 
    },
    { 
        id: 'drv-4', 
        name: 'Issoufou Amadou', 
        phone: '+227 97 44 55 66', 
        vehicle: 'Scooter Honda Ace', 
        plateNumber: 'NI-1188-D',
        zone: 'Wadata / Sonuci',
        status: 'En pause',
        rating: 4.7, 
        totalDeliveries: 64,
        joinedDate: '2024-03-20',
        avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200' 
    },
    { 
        id: 'drv-5', 
        name: 'Seydou Boubacar', 
        phone: '+227 98 10 20 30', 
        vehicle: 'Moto Haojue 110', 
        plateNumber: 'NI-5541-E',
        zone: 'Niamey 2000 / Cité Caisse',
        status: 'Inactif',
        rating: 4.6, 
        totalDeliveries: 31,
        joinedDate: '2024-04-05',
        avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200' 
    },
];

export interface DeliveryIncident {
    id: string;
    date: string;
    reportedBy: 'livreur' | 'admin' | 'client';
    type: 'retard' | 'adresse_incorrecte' | 'client_injoignable' | 'panne' | 'autre';
    description: string;
    status: 'Ouvert' | 'Résolu';
    resolution?: string;
}

export const availableDrivers: OrderDriver[] = [
    { id: 'drv-1', name: 'Ibrahim Oumarou', phone: '+227 96 12 34 56', vehicle: 'Moto TVS #01', rating: 4.9, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200' },
    { id: 'drv-2', name: 'Sani Abdou', phone: '+227 90 88 77 66', vehicle: 'Tricycle #03', rating: 4.8, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200' },
    { id: 'drv-3', name: 'Mahamadou Harouna', phone: '+227 92 11 22 33', vehicle: 'Moto Yam #05', rating: 5.0, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200' },
];

export interface Order {
  id: string;
  date: string;
  customerName: string;
  customerId: string;
  customerPhone: string;
  deliveryAddress: string;
  items: OrderItem[];
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  deliveryCoords?: { lat: number; lng: number; };
  driver?: OrderDriver;
  driverStatus?: 'Non assigné' | 'Assigné' | 'En cours de route' | 'Arrivé sur place' | 'Livrée avec succès' | 'Problème signalé';
  driverLocation?: { lat: number; lng: number; };
  etaMinutes?: number;
  incidents?: DeliveryIncident[];
  adminNotes?: string;
}

export interface Settings {
    paymentMethods: string[];
    deliveryFees: {
        centreVille: number;
        peripherie: number;
        nightCentreVille: number; // Tarif nuit Centre
        nightPeripherie: number;  // Tarif nuit Périphérie
    };
    openingHours: {
        weekdays: string;
        sunday: string;
    };
    deliveryZones: {
        centreVille: string[];
        peripherie: string[];
    };
}


const demoReviews: Review[] = [
    { id: 'r1', userId: 'u1', userName: 'Aïcha T.', rating: 5, comment: 'Le meilleur Thieboudienne de Niamey, sans hésiter ! Frais et savoureux.', date: '2023-10-25' },
    { id: 'r2', userId: 'u2', userName: 'Moussa D.', rating: 4, comment: 'Très bon, mais j\'aurais aimé un peu plus de légumes.', date: '2023-10-24' },
];


export const initialDishes: Dish[] = [
    // Entrées (Nouveau)
    { id: 'e01', name: 'Pastels (x6)', category: 'Entrée', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1606509653832-6ba1239c0303?auto=format&fit=crop&w=800', description: 'Petits chaussons farcis au poisson, servis avec une sauce tomate relevée.', tags: ['Spécialité'], allergens: ['Gluten', 'Poisson'] },
    { id: 'e02', name: 'Salade Niçoise', category: 'Entrée', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800', description: 'Salade fraîche avec thon, oeufs durs, olives et légumes croquants.', tags: ['Végétarien'], allergens: ['Oeuf', 'Poisson'] },
    { id: 'e03', name: 'Ailes de Poulet (x5)', category: 'Entrée', price: 2000, imageUrl: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800', description: 'Ailes de poulet marinées et frites croustillantes.', tags: [], allergens: [] },

    // Plats Africains (15)
    { id: 'd01', name: 'Thieboudienne Poisson', category: 'Plat Africain', price: 4500, imageUrl: 'https://i.ibb.co/dsqpK65M/1763925267064.jpg', description: 'Le plat national sénégalais, riz au poisson et légumes frais.', reviews: demoReviews, isDailySpecial: true, tags: ['Spécialité'], allergens: ['Poisson'] },
    { id: 'd02', name: 'Yassa Poulet', category: 'Plat Africain', price: 3500, imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800', description: 'Poulet mariné au citron et oignons, grillé à la perfection.', tags: ['Épicé'], allergens: [] },
    { id: 'd03', name: 'Mafe', category: 'Plat Africain', price: 4000, imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800', description: 'Viande tendre mijotée dans une sauce arachide riche et savoureuse.', tags: [], allergens: ['Arachide'] },
    { id: 'd04', name: 'Poisson Braisé', category: 'Plat Africain', price: 5000, imageUrl: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800', description: 'Poisson frais entier, assaisonné et grillé, servi avec alloco.', tags: ['Épicé', 'Spécialité'], allergens: ['Poisson'] },
    { id: 'd05', name: 'Dibi (Mouton grillé)', category: 'Plat Africain', price: 6000, imageUrl: 'https://images.unsplash.com/photo-1603360946369-dc9bb6f54511?auto=format&fit=crop&w=800', description: 'Tendres morceaux de mouton marinés et grillés, servis avec des oignons.', tags: ['Épicé'], allergens: [] },
    { id: 'd06', name: 'Foutou Banane & Sauce Graine', category: 'Plat Africain', price: 4000, imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800', description: 'Purée de banane plantain servie avec une délicieuse sauce aux noix de palme.', tags: [], allergens: [] },
    { id: 'd07', name: 'Kedjenou de Poulet', category: 'Plat Africain', price: 4500, imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800', description: 'Poulet mijoté aux légumes et épices dans une sauce savoureuse.', tags: ['Épicé'], allergens: [] },
    { id: 'd08', name: 'Attiéké Poisson', category: 'Plat Africain', price: 4500, imageUrl: 'https://i.ibb.co/sJp015fL/1763925310867.jpg', description: 'Semoule de manioc accompagnée de poisson frit ou braisé et de crudités.', tags: [], allergens: ['Poisson'] },
    { id: 'd09', name: 'Ndolé', category: 'Plat Africain', price: 5500, imageUrl: 'https://images.unsplash.com/photo-1643656073480-e318fd2d8e25?auto=format&fit=crop&w=800', description: 'Plat camerounais à base de feuilles amères, arachides et viande ou crevettes.', tags: ['Spécialité'], allergens: ['Arachide', 'Crevettes'] },
    { id: 'd10', name: 'Saka Saka', category: 'Plat Africain', price: 4000, imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800', description: 'Feuilles de manioc pilées et mijotées avec de l\'huile de palme et du poisson fumé.', tags: [], allergens: ['Poisson'] },
    { id: 'd11', name: 'Doukounou (Spécialité)', category: 'Plat Africain', price: 3500, imageUrl: 'https://i.ibb.co/DHQTwJmG/1763925615470.jpg', description: 'Pâte de maïs cuite à la vapeur, notre spécialité maison incontournable.', tags: ['Spécialité', 'Végétarien'], allergens: [] },
    { id: 'd12', name: 'Soupe Kandia (Gombo)', category: 'Plat Africain', price: 3500, imageUrl: 'https://images.unsplash.com/photo-1625937329365-53a747883cb7?auto=format&fit=crop&w=800', description: 'Soupe gluante à base de gombo, viande et fruits de mer.', tags: [], allergens: ['Crustacés'] },
    { id: 'd13', name: 'Riz au Gras', category: 'Plat Africain', price: 3000, imageUrl: 'https://images.unsplash.com/photo-1633504396629-323fd96e46a0?auto=format&fit=crop&w=800', description: 'Riz cuit dans un bouillon de viande et de légumes riche en saveurs.', tags: [], allergens: [] },
    { id: 'd14', name: 'Alloco', category: 'Plat Africain', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1603088549196-ebc47eb28576?auto=format&fit=crop&w=800', description: 'Bananes plantain mûres frites, servies en accompagnement ou en plat.', tags: ['Végétarien'], allergens: [] },
    { id: 'd15', name: 'Brochettes de boeuf', category: 'Plat Africain', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1529193591184-b1d580690dd0?auto=format&fit=crop&w=800', description: 'Cubes de boeuf marinés et grillés, un classique de la street food.', tags: [], allergens: [] },

    // Plats Européens (10)
    { id: 'd16', name: 'Pizza Margherita', category: 'Plat Européen', price: 5000, imageUrl: 'https://images.unsplash.com/photo-1574071318500-d0d6804129f6?auto=format&fit=crop&w=800', description: 'La classique pizza italienne avec sauce tomate, mozzarella et basilic frais.', tags: ['Végétarien'], allergens: ['Gluten', 'Lactose'] },
    { id: 'd17', name: 'Spaghetti Bolognaise', category: 'Plat Européen', price: 4500, imageUrl: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?auto=format&fit=crop&w=800', description: 'Pâtes spaghetti servies avec une riche sauce à la viande mijotée.', tags: [], allergens: ['Gluten'] },
    { id: 'd18', name: 'Lasagnes à la Bolognaise', category: 'Plat Européen', price: 5500, imageUrl: 'https://images.unsplash.com/photo-1574868702532-8366579f78ad?auto=format&fit=crop&w=800', description: 'Couches de pâtes, sauce bolognaise, béchamel et fromage, gratinées au four.', tags: [], allergens: ['Gluten', 'Lactose'] },
    { id: 'd19', name: 'Steak Frites', category: 'Plat Européen', price: 6500, imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800', description: 'Un morceau de boeuf grillé selon votre goût, servi avec des frites croustillantes.', tags: [], allergens: [] },
    { id: 'd20', name: 'Quiche Lorraine', category: 'Plat Européen', price: 3500, imageUrl: 'https://images.unsplash.com/photo-1644320225070-7793323cb877?auto=format&fit=crop&w=800', description: 'Tarte salée à base de pâte brisée, lardons, oeufs et crème fraîche.', tags: [], allergens: ['Gluten', 'Lactose', 'Oeuf'] },
    { id: 'd21', name: 'Boeuf Bourguignon', category: 'Plat Européen', price: 7000, imageUrl: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=800', description: 'Ragoût de boeuf mijoté longuement dans du vin rouge avec des légumes.', tags: [], allergens: [] },
    { id: 'd22', name: 'Paella Valenciana', category: 'Plat Européen', price: 8000, imageUrl: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800', description: 'Plat espagnol à base de riz, safran, poulet, lapin et légumes.', tags: [], allergens: ['Crustacés'] },
    { id: 'd23', name: 'Fish and Chips', category: 'Plat Européen', price: 5000, imageUrl: 'https://images.unsplash.com/photo-1579208575657-c595a05383b7?auto=format&fit=crop&w=800', description: 'Filet de poisson pané et frit, servi avec des frites et une sauce tartare.', tags: [], allergens: ['Gluten', 'Poisson'] },
    { id: 'd24', name: 'Salade César', category: 'Plat Européen', price: 4000, imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800', description: 'Laitue romaine, croûtons, parmesan et poulet grillé, avec une sauce César.', tags: [], allergens: ['Gluten', 'Lactose'] },
    { id: 'd25', name: 'Croque Monsieur', category: 'Plat Européen', price: 3000, imageUrl: 'https://images.unsplash.com/photo-1619860860774-1e2e1737743c?auto=format&fit=crop&w=800', description: 'Sandwich chaud au jambon et au fromage, gratiné à la béchamel.', tags: [], allergens: ['Gluten', 'Lactose'] },

    // Boissons (7)
    { id: 'd26', name: 'Bissap', category: 'Boisson', price: 500, imageUrl: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800', description: 'Jus de fleurs d\'hibiscus, rafraîchissant et acidulé.', tags: ['Végétarien'], allergens: [] },
    { id: 'd27', name: 'Jus de Gingembre', category: 'Boisson', price: 500, imageUrl: 'https://images.unsplash.com/photo-1626138239527-706df3273ceb?auto=format&fit=crop&w=800', description: 'Jus de gingembre frais, piquant et revigorant.', tags: ['Végétarien', 'Épicé'], allergens: [] },
    { id: 'd28', name: 'Jus de Bouye', category: 'Boisson', price: 700, imageUrl: 'https://images.unsplash.com/photo-1623594497200-3e4c392062e1?auto=format&fit=crop&w=800', description: 'Jus crémeux à base de fruit du baobab (pain de singe).', tags: ['Végétarien'], allergens: ['Lactose'] },
    { id: 'd29', name: 'Coca-Cola', category: 'Boisson', price: 600, imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800', description: 'Boisson gazeuse rafraîchissante.', tags: [], allergens: [] },
    { id: 'd30', name: 'Fanta', category: 'Boisson', price: 600, imageUrl: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=800', description: 'Boisson gazeuse à l\'orange.', tags: [], allergens: [] },
    { id: 'd31', name: 'Eau Minérale', category: 'Boisson', price: 500, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800', description: 'Bouteille d\'eau minérale de 1,5L.', tags: [], allergens: [] },
    { id: 'd32', name: 'Jus d\'ananas frais', category: 'Boisson', price: 1000, imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800', description: 'Jus d\'ananas pressé minute, sans sucre ajouté.', tags: ['Végétarien'], allergens: [] },
    
    // Desserts (8)
    { id: 'd33', name: 'Thiackry', category: 'Dessert', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800', description: 'Dessert sénégalais à base de semoule de mil et de yaourt sucré.', tags: ['Végétarien'], allergens: ['Lactose', 'Gluten'] },
    { id: 'd34', name: 'Gâteau au chocolat', category: 'Dessert', price: 2000, imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800', description: 'Part de gâteau moelleux au chocolat intense.', tags: ['Végétarien'], allergens: ['Gluten', 'Lactose', 'Oeuf'] },
    { id: 'd35', name: 'Crème brûlée', category: 'Dessert', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=800', description: 'Crème riche à la vanille avec une fine couche de caramel croquant.', tags: ['Végétarien'], allergens: ['Lactose', 'Oeuf'] },
    { id: 'd36', name: 'Mousse au chocolat', category: 'Dessert', price: 2000, imageUrl: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=800', description: 'Mousse légère et aérienne au chocolat noir.', tags: ['Végétarien'], allergens: ['Lactose', 'Oeuf'] },
    { id: 'd37', name: 'Tiramisu', category: 'Dessert', price: 3000, imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800', description: 'Dessert italien classique au mascarpone, café et biscuits.', tags: ['Végétarien'], allergens: ['Gluten', 'Lactose', 'Oeuf'] },
    { id: 'd38', name: 'Salade de fruits frais', category: 'Dessert', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1568158879083-c42bd604709d?auto=format&fit=crop&w=800', description: 'Mélange de fruits de saison, frais et léger.', tags: ['Végétarien'], allergens: [] },
    { id: 'd39', name: 'Beignets Africains (Mikate)', category: 'Dessert', price: 1000, imageUrl: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800', description: 'Beignets sucrés et moelleux, un délice à tout moment.', tags: ['Végétarien'], allergens: ['Gluten'] },
    { id: 'd40', name: 'Dêguê', category: 'Dessert', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800', description: 'Yaourt crémeux mélangé à des granulés de mil, sucré et savoureux.', tags: ['Végétarien'], allergens: ['Lactose', 'Gluten'] },
];

export const initialBoxes: Box[] = [
    { id: 'b01', name: 'Box Sauce Gombo', price: 2500, description: 'Une sauce gluante et savoureuse, parfaite avec du Tô.', imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800' },
    { id: 'b02', name: 'Box Sauce Mafe', price: 3000, description: 'Sauce onctueuse à base de pâte d\'arachide.', imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800' },
    { id: 'b03', name: 'Box Sauce Épinards', price: 2500, description: 'Sauce saine et délicieuse aux feuilles d\'épinards.', imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800' },
    { id: 'b04', name: 'Box Sauce Graine', price: 3500, description: 'Sauce riche et parfumée à base de noix de palme.', imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800' },
];

export const initialOrders: Order[] = [];

export const initialSettings: Settings = {
    paymentMethods: ['Mynita', 'Amanata', 'Alliza', 'Zeyna', 'Espèces'],
    deliveryFees: {
        centreVille: 1000,
        peripherie: 1500,
        nightCentreVille: 1500, // Tarif > 21h
        nightPeripherie: 2000,  // Tarif > 21h
    },
    openingHours: {
        weekdays: '09h à 22h',
        sunday: '12h à 21h',
    },
    deliveryZones: {
        centreVille: ['yantala', 'plateau', 'petit marché', 'grand marché', 'sonuci', 'koira kano', 'kalley', 'gamkalley', 'zarmaganda', 'centre ville', 'ville', 'niamey bas', 'terminus'],
        peripherie: ['aéroport', 'goudel', 'koira teguy', 'saga', 'harobanda', 'talladjé', 'bobiel', 'francophonie', 'niamey 2000'],
    }
};
