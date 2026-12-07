import axios from "axios";

// 🧠 এখানে .env থেকে URL নিচ্ছি
const API_URL = import.meta.env.VITE_API_BASE;

// Image base is derived from VITE_API_BASE automatically:
//   http://127.0.0.1:8000/api                      -> http://127.0.0.1:8000/storage
//   https://nrbsoftware.com/setting/public/api     -> https://nrbsoftware.com/setting/public/storage
export const IMAGE_BASE: string = (API_URL as string).replace(/\/api\/?$/, "/storage");
export const imgUrl = (path?: string | null) => (path ? `${IMAGE_BASE}/${path}` : "");

const http = axios.create({ baseURL: API_URL, timeout: 15000 });

// Registry: fetch function -> react-query key
const keyRegistry = new Map<unknown, string>();
export const keyOf = (fn: unknown): string => keyRegistry.get(fn) ?? "unknown";

function makeGetter<T>(key: string, path: string) {
    const fn = async (): Promise<T[]> => {
        const res = await http.get<{ data: T[] }>(`/${path}`);
        return res.data.data;
    };
    keyRegistry.set(fn, key);
    return fn;
}

// One request that returns everything the Home page needs
export const getHomeBundle = async (): Promise<Record<string, unknown[]>> => {
    const res = await http.get<{ data: Record<string, unknown[]> }>("/home");
    return res.data.data;
};
export const HOME_KEYS = ["services", "products", "reviews", "companies", "clients", "galleries", "sliders"] as const;
export const ALL_KEYS = ["aboutss", "employees", "projects"] as const;


//////////////////////////////////////////////////////
// About
//////////////////////////////////////////////////////
export interface AboutData {
    mission: string;
}

export const getAbouts = makeGetter<AboutData>("aboutss", "aboutss");


//////////////////////////////////////////////////////
// Clients
//////////////////////////////////////////////////////
export interface ClientData {
    image: string;
    company_name: string;
}

export const getClients = makeGetter<ClientData>("clients", "clients");


//////////////////////////////////////////////////////
// Reviews
//////////////////////////////////////////////////////
export interface ReviewData {
    id: number;
    client_name: string;
    company_name: string;
    description: string;
    rating: number;
}

export const getReviews = makeGetter<ReviewData>("reviews", "reviews");


//////////////////////////////////////////////////////
// Sliders
//////////////////////////////////////////////////////
export interface SliderData {
    id: number;
    title: string;
    description: string;
    slider_image: string;
}

export const getSliders = makeGetter<SliderData>("sliders", "sliders");


//////////////////////////////////////////////////////
// Galleries
//////////////////////////////////////////////////////
export interface GalleryData {
    id: number;
    title: string;
    description: string;
    image: string;
}

export const getGalleries = makeGetter<GalleryData>("galleries", "galleries");


//////////////////////////////////////////////////////
// Companies
//////////////////////////////////////////////////////
export interface CompanyData {
    id: number;
    company_address: string;
    phone_number: string;
    email: string;
    facebook: string;
    youtube: string;
    linkdin: string;
    twitter: string;
    left_logo: string;
    maps: string;
}

export const getCompanies = makeGetter<CompanyData>("companies", "companies");


//////////////////////////////////////////////////////
// Services
//////////////////////////////////////////////////////
export interface ServiceFeature {
    id: number;
    service_id: number;
    feature: string;
}

export interface ServiceData {
    id: number;
    category_id: number;
    title: string;
    description: string;
    othertext: string;
    image: string | null;
    features: ServiceFeature[];
}

export const getServices = makeGetter<ServiceData>("services", "services");


//////////////////////////////////////////////////////
// Products
//////////////////////////////////////////////////////
export interface ProductFeature {
    id: number;
    product_id: number;
    feature: string;
    created_at: string;
    updated_at: string;
}

export interface ProductCategory {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
}

export interface ProductData {
    id: number;
    category_id: number | null;
    name: string;
    description: string | null;
    images: string;
    status: number;
    created_at: string;
    updated_at: string;
    category: ProductCategory | null;
    features: ProductFeature[];
}

export const getProducts = makeGetter<ProductData>("products", "products");


//////////////////////////////////////////////////////
// Employees
//////////////////////////////////////////////////////
export interface EmployeeData {
    id: number;
    name: string;
    designation: string;
    description: string;
    image: string;
}

export const getEmployees = makeGetter<EmployeeData>("employees", "employees");


//////////////////////////////////////////////////////
// Projects
//////////////////////////////////////////////////////
export interface ProjectData {
    id: number;
    title: string;
    client_name: string;
    description: string;
    othertext: string;
    image: string;
    status: number;
}

export const getProjects = makeGetter<ProjectData>("projects", "projects");
