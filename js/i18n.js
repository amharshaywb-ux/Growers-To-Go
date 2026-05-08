// ═══════════════════════════════════════════
// I18n — Complete Bilingual Dictionary & Engine
// Every text string in the entire application
// ═══════════════════════════════════════════

const I18n = (() => {
  const translations = {
    en: {
      // ── NAVIGATION ──
      nav_home: 'Home', nav_shop: 'Shop', nav_categories: 'Categories ▾',
      nav_plant_care: 'Plant Care', nav_gift_plants: 'Gift Plants',
      nav_corporate: 'Corporate', nav_about: 'About', nav_contact: 'Contact',
      nav_account: 'My Account', nav_admin: 'Admin', nav_plant_doctor: 'Plant Doctor',
      nav_cart: 'Cart',

      // ── HEADER / SEARCH ──
      header_subtitle: 'Plant Studio',
      search_placeholder: 'Search plants...', search_no_results: 'No plants found',
      aria_search: 'Search', aria_account: 'Account', aria_cart: 'Cart',
      aria_menu: 'Menu', aria_close: 'Close', aria_dark_mode: 'Toggle dark mode',
      aria_prev: 'Previous', aria_next: 'Next', aria_back_top: 'Back to top',
      aria_remove_item: 'Remove item', aria_wishlist: 'Add to wishlist',
      aria_quick_view: 'Quick view', aria_grid_view: 'Grid view', aria_list_view: 'List view',
      aria_slide: 'Slide {n}',

      // ── HERO ──
      hero_label: 'Premium Plant Collection',
      hero_cta_shop: 'Shop Plants →', hero_cta_care: 'Plant Care Guide',
      hero_scroll: 'Scroll',

      // ── FEATURES BAR ──
      feat_shipping_title: 'Free Shipping', feat_shipping_desc: 'On orders over €50',
      feat_guarantee_title: 'Health Guarantee', feat_guarantee_desc: '30-day plant warranty',
      feat_guides_title: 'Care Guides', feat_guides_desc: 'Expert tips included',
      feat_eco_title: 'Eco Packaging', feat_eco_desc: '100% sustainable',

      // ── SECTION LABELS ──
      label_explore: 'Explore', label_popular: 'Popular', label_fresh: 'Fresh Arrivals',
      label_gift_exp: 'Gift Experience', label_free_tool: 'Free Tool',
      label_what_say: 'What They Say', label_follow: 'Follow Us',
      label_our_story: 'Our Story', label_our_mission: 'Our Mission',
      label_our_values: 'What We Stand For', label_meet_team: 'Meet the Team',
      label_get_in_touch: 'Get in Touch', label_services: 'Our Services',
      label_plant_wiki: 'Plant Wiki', label_complete_look: 'Complete the Look',
      label_you_may_like: 'You May Also Like',

      // ── SECTION TITLES ──
      title_shop_category: 'Shop by Category',
      title_bestsellers: 'Best Sellers',
      title_new_arrivals: 'New Arrivals',
      title_gift_sets: 'Curated Gift Sets',
      title_plant_doctor: 'AI Plant Doctor',
      title_customer_stories: 'Customer Stories',
      title_newsletter: 'Join the Plant Lovers Club',
      title_instagram: '#GrowersToGoLife',
      title_about: 'About Growers to go',
      title_making_easy: 'Making Plant Parenthood Easy',
      title_our_values: 'Our Values',
      title_green_team: 'The Green Team',
      title_contact: 'Contact Us',
      title_corporate: 'Corporate Greenery Solutions',
      title_what_offer: 'What We Offer',
      title_care_guide: 'Plant Care Guide',
      title_ai_doctor: 'AI Plant Doctor',
      title_gift_builder: 'Build Your Gift',
      title_shopping_cart: 'Shopping Cart',
      title_my_orders: 'My Orders',
      title_my_wishlist: 'My Wishlist',
      title_saved_addr: 'Saved Addresses',
      title_reminders: 'Plant Care Reminders',
      title_account_settings: 'Account Settings',
      title_accessories: 'Accessories & Add-ons',
      title_related: 'Related Plants',
      title_admin: 'Dashboard',
      title_ready_green: 'Ready to Go Green?',

      // ── SECTION SUBTITLES ──
      sub_categories: 'Find the perfect plant for your space, lifestyle, and experience level',
      sub_bestsellers: 'Our customers\' favorite plants',
      sub_arrivals: 'Just landed — the latest additions to our greenhouse',
      sub_gifts: 'Thoughtful combinations for every occasion',
      sub_doctor_home: 'Upload a photo of your plant and get instant diagnosis, care tips, and treatment recommendations powered by AI.',
      sub_testimonials: 'Real experiences from our plant community',
      sub_newsletter: 'Get 10% off your first order + exclusive care tips delivered weekly.',
      sub_instagram: 'Tag us for a chance to be featured',
      sub_about: 'Born from a passion for plants and modern design, Growers to go is on a mission to bring nature into every living space.',
      sub_care: 'Everything you need to keep your plants thriving',
      sub_contact: 'Have a question? We\'d love to hear from you.',
      sub_corporate: 'Transform your office environment with curated plant solutions. From individual desk plants to complete office greenery design.',
      sub_corp_cta: 'Get a custom quote for your office. Our team will visit your space and create a tailored plant plan.',

      // ── BUTTONS ──
      btn_shop_now: 'Shop Now →', btn_add_cart: 'Add to Cart',
      btn_add_cart_icon: '🛒 Add to Cart',
      btn_view_all: 'View All →', btn_build_gift: 'Build Your Gift',
      btn_try_doctor: 'Try Plant Doctor →', btn_subscribe: 'Subscribe',
      btn_start_shopping: 'Start Shopping →', btn_checkout: 'Proceed to Checkout →',
      btn_apply: 'Apply', btn_send_message: 'Send Message →',
      btn_save_changes: 'Save Changes', btn_request_quote: 'Request a Quote →',
      btn_contact_us: 'Contact Us', btn_browse_plants: 'Browse Plants',
      btn_read_more: 'Read More →', btn_upload_another: 'Upload Another Photo',
      btn_next_pot: 'Next: Choose Pot →', btn_next_extras: 'Next: Add Extras →',
      btn_back: '← Back', btn_add_gift_cart: '🎁 Add Gift to Cart',
      btn_edit: 'Edit', btn_continue: 'Continue Shopping',

      // ── SHOP PAGE ──
      shop_title: 'Shop', shop_filters: 'Filters', shop_clear_all: 'Clear All',
      shop_category: 'Category', shop_indoor: 'Indoor Plants', shop_outdoor: 'Outdoor Plants',
      shop_succulents: 'Succulents & Cactus', shop_rare: 'Rare Exotic',
      shop_light_req: 'Light Requirement', shop_low_light: 'Low Light',
      shop_indirect: 'Indirect Light', shop_bright: 'Bright Light', shop_full_sun: 'Full Sun',
      shop_watering: 'Watering', shop_water_low: 'Low', shop_water_mod: 'Moderate',
      shop_water_freq: 'Frequent',
      shop_difficulty: 'Difficulty', shop_beginner: 'Beginner',
      shop_intermediate: 'Intermediate', shop_expert: 'Expert',
      shop_size: 'Plant Size', shop_size_sm: 'Small (Desk)', shop_size_md: 'Medium',
      shop_size_lg: 'Large (Statement)',
      shop_specialty: 'Specialty', shop_air_purify: 'Air Purifying', shop_pet_safe: 'Pet Safe',
      shop_price: 'Price Range',
      shop_showing: 'Showing', shop_plants: 'plants',
      shop_sort_best: 'Best Selling', shop_sort_new: 'Newest',
      shop_sort_price_low: 'Price: Low → High', shop_sort_price_high: 'Price: High → Low',
      shop_sort_rating: 'Customer Rating', shop_sort_diff: 'Difficulty: Easy → Hard',
      shop_sort_name: 'Name: A → Z',
      shop_mobile_filters: 'Filters',
      shop_no_results_title: 'No plants found',
      shop_no_results_text: 'Try adjusting your filters',

      // ── PRODUCT PAGE ──
      product_reviews: 'reviews', product_tax: 'Tax included. Shipping calculated at checkout.',
      product_zoom: 'Hover to zoom', product_custom_pot: 'Customize Your Pot',
      product_material: 'Material', product_color: 'Color',
      product_ceramic: 'Ceramic', product_terracotta: 'Terracotta',
      product_concrete: 'Concrete', product_glass: 'Glass',
      product_details: 'Plant Details', product_care_tab: 'Care Guide',
      product_reviews_tab: 'Reviews',
      product_family: 'Family', product_origin: 'Origin',
      product_growth: 'Growth Speed', product_max_height: 'Max Height',
      product_temperature: 'Temperature', product_difficulty: 'Difficulty',
      care_water: 'Water', care_light: 'Light', care_humidity: 'Humidity', care_pet: 'Pet Safe',
      care_yes: 'Yes', care_no: 'No',

      // ── CART ──
      cart_title: 'Shopping Cart', cart_empty_title: 'Your Cart is Empty',
      cart_empty_text: 'Looks like you haven\'t added any plants yet. Explore our collection and find your perfect green companion.',
      cart_order_summary: 'Order Summary',
      cart_subtotal: 'Subtotal', cart_shipping: 'Shipping', cart_total: 'Total',
      cart_free: 'Free', cart_secure: 'Secure payment guaranteed',
      cart_promo_placeholder: 'Promo code', cart_variant: 'Ceramic pot • White',
      cart_coming_soon: 'Coming Soon',
      cart_coming_soon_sub: 'Checkout will be available soon',

      // ── GIFT BUILDER ──
      gb_choose_plant: 'Choose Plant', gb_choose_pot: 'Choose Pot', gb_add_extras: 'Add Extras',
      gb_step1_title: 'Choose a Plant', gb_step1_sub: 'Select the perfect plant for your gift',
      gb_step2_title: 'Choose a Pot Style', gb_step2_sub: 'Select packaging for your gift',
      gb_step3_title: 'Add Extras', gb_step3_sub: 'Make your gift extra special',
      gb_ceramic: 'Ceramic White', gb_terracotta: 'Terracotta', gb_gift_box: 'Gift Box',
      gb_chocolates: 'Artisan Chocolates', gb_candle: 'Scented Candle', gb_card: 'Personal Card',
      gb_message_ph: 'Write a personal message for the recipient...',
      gb_summary: 'Gift Summary', gb_select_plant: 'Please select a plant first',
      gb_select_pot: 'Please choose a pot style first',
      gb_gift_created: 'Gift Created!', gb_gift_added: 'Your gift has been added to cart',

      // ── PLANT DOCTOR ──
      pd_title: 'AI Plant Doctor',
      pd_subtitle: 'Upload a photo of your plant and our AI will analyze leaf color, spots, yellowing, and drooping to provide diagnosis and care tips.',
      pd_drop_title: 'Drop your plant photo here',
      pd_drop_text: 'or click to browse · JPG, PNG up to 10MB',
      pd_upload_another: 'Upload Another Photo',
      pd_analyzing: 'Analyzing your plant...',
      pd_step1: 'Scanning leaf structure', pd_step2: 'Analyzing color patterns',
      pd_step3: 'Checking for diseases', pd_step4: 'Generating care tips',
      pd_api_prompt: 'Please enter your Anthropic API key to use AI diagnosis:',
      pd_api_missing: 'API key required for AI diagnosis',
      pd_error: 'Analysis failed. Please try again.',
      pd_no_api_title: 'Demo Mode',
      pd_no_api_text: 'Enter your API key for real AI diagnosis, or view this demo result.',
      pd_powered: 'Powered by Claude AI',

      // ── PLANT CARE PAGE ──
      pc_water_title: 'The Ultimate Watering Guide',
      pc_water_text: 'Learn the signs of overwatering and underwatering. Master the art of keeping your plants perfectly hydrated.',
      pc_light_title: 'Understanding Light Requirements',
      pc_light_text: 'Direct, indirect, low light — what does it all mean? A comprehensive guide to plant lighting.',
      pc_repot_title: 'When & How to Repot',
      pc_repot_text: 'Know the signs your plant needs a bigger home and learn the step-by-step repotting technique.',
      pc_air_title: 'Best Air Purifying Plants',
      pc_air_text: 'NASA-approved plants that clean your indoor air. The science behind plant-based air purification.',
      pc_pet_title: 'Pet-Safe Plant Guide',
      pc_pet_text: 'Keep your furry friends safe. Complete list of non-toxic plants safe for cats and dogs.',
      pc_disease_title: 'Common Plant Diseases & Fixes',
      pc_disease_text: 'Identify yellowing, spots, drooping, and more. Quick diagnosis and treatment for plant problems.',
      pc_basics: 'Basics', pc_essentials: 'Essentials', pc_advanced: 'Advanced',
      pc_health: 'Health', pc_safety: 'Safety', pc_disease: 'Disease',

      // ── ABOUT ──
      about_mission_p1: 'We believe everyone deserves the joy of living with plants. That\'s why we hand-select every plant, provide expert care guides, and offer a 30-day health guarantee.',
      about_mission_p2: 'Founded in 2020 in Madrid, Growers to go has grown from a small market stall to Spain\'s premier online plant destination, serving over 50,000 plant parents across Europe.',
      about_customers: 'Happy Customers', about_varieties: 'Plant Varieties',
      about_rating: 'Average Rating',
      about_sustainability: 'Sustainability',
      about_sustainability_text: '100% eco-friendly packaging, carbon-neutral delivery, and partnerships with local growers.',
      about_community: 'Community',
      about_community_text: 'Building a global community of plant lovers through education, events, and shared knowledge.',
      about_quality: 'Quality',
      about_quality_text: 'Every plant is hand-inspected and cared for by our expert team before shipping to your door.',
      about_role1: 'Founder & CEO', about_role2: 'Head Botanist',
      about_role3: 'Design Director', about_role4: 'Tech Lead',

      // ── CONTACT ──
      contact_first: 'First Name', contact_last: 'Last Name', contact_email: 'Email',
      contact_subject: 'Subject', contact_message: 'Message',
      contact_msg_ph: 'Tell us how we can help...',
      contact_general: 'General Inquiry', contact_order: 'Order Support',
      contact_care_q: 'Plant Care Question', contact_corp: 'Corporate Partnership',
      contact_wholesale: 'Wholesale',
      contact_info: 'Contact Information',
      contact_address: 'Address', contact_phone: 'Phone', contact_hours: 'Hours',
      contact_sent: 'Message Sent!', contact_sent_text: 'We\'ll get back to you within 24 hours.',

      // ── CORPORATE ──
      corp_office: 'Office Plant Styling',
      corp_office_text: 'Complete green design for offices, lobbies, meeting rooms, and co-working spaces tailored to your brand.',
      corp_gifts: 'Corporate Gift Packages',
      corp_gifts_text: 'Premium plant gifts for team members, clients, and partners with custom branding and personal messages.',
      corp_bulk: 'Bulk Orders',
      corp_bulk_text: 'Volume discounts on orders of 20+ plants. Dedicated account manager and priority delivery.',
      corp_offices: 'Offices Served', corp_delivered: 'Plants Delivered',
      corp_satisfaction: 'Client Satisfaction', corp_support: 'Support Available',

      // ── ACCOUNT ──
      acct_orders: 'Orders', acct_wishlist: 'Wishlist', acct_addresses: 'Addresses',
      acct_reminders: 'Plant Reminders', acct_settings: 'Settings',
      acct_full_name: 'Full Name', acct_language: 'Language',
      acct_saved: 'Saved!', acct_saved_text: 'Your settings have been updated',
      acct_empty_wish: 'Your wishlist is empty.', acct_browse: 'Browse plants',
      acct_delivered: 'Delivered', acct_shipping: 'Shipping',
      acct_items: 'items', acct_item: 'item',
      acct_home: 'Home', acct_due_soon: 'Due Soon', acct_on_track: 'On Track',

      // ── ADMIN ──
      admin_revenue: 'Revenue', admin_orders_today: 'Orders Today',
      admin_active_products: 'Active Products', admin_low_stock: 'Low Stock Alerts',
      admin_vs_month: '↑ 12.5% vs last month', admin_vs_yesterday: '↑ 8.2% vs yesterday',
      admin_this_week: '+12 this week', admin_attention: 'Needs attention',
      admin_revenue_overview: 'Revenue Overview', admin_sales_cat: 'Sales by Category',
      admin_top_products: 'Top Products', admin_recent_orders: 'Recent Orders',
      admin_product: 'Product', admin_category: 'Category', admin_price: 'Price',
      admin_stock: 'Stock', admin_rating_col: 'Rating', admin_actions: 'Actions',
      admin_order_id: 'Order ID', admin_customer: 'Customer',
      admin_items_col: 'Items', admin_total: 'Total', admin_date: 'Date',
      admin_status: 'Status',
      admin_in_stock: 'In Stock', admin_low: 'Low Stock', admin_critical: 'Critical',
      status_delivered: 'Delivered', status_shipping: 'Shipping', status_processing: 'Processing',

      // ── FOOTER ──
      footer_tagline: 'Bringing nature into modern living spaces since 2020.',
      footer_categories: 'Categories', footer_support: 'Support', footer_contact: 'Contact',
      footer_indoor: 'Indoor Plants', footer_outdoor: 'Outdoor Plants',
      footer_succulents: 'Succulents', footer_shipping: 'Shipping',
      footer_returns: 'Returns', footer_faq: 'FAQ',
      footer_secure: 'Secure Payment', footer_stripe: 'Stripe & PayPal',
      footer_guarantee: '30-Day Guarantee', footer_terms: 'Terms',
      footer_privacy: 'Privacy', footer_cookie: 'Cookie Policy',
      footer_copyright: '\u00a9 2025 Growers to go. All rights reserved.',
      footer_nl_title: 'Stay Rooted With Us',
      footer_nl_text: 'Subscribe for plant care tips and exclusive offers',
      footer_nl_placeholder: 'Enter your email', footer_nl_btn: 'Join',
      footer_nl_subscribed: 'Subscribed!', footer_nl_welcome: 'Welcome!',

      // ── TOASTS ──
      toast_cart_added: 'Added to Cart!', toast_cart_removed: 'Removed from Cart',
      toast_wish_added: 'Added to Wishlist!', toast_wish_removed: 'Removed from Wishlist',
      toast_subscribed: 'Subscribed!', toast_subscribed_sub: 'Welcome to the Plant Lovers Club',

      // ── BREADCRUMBS ──
      breadcrumb_home: 'Home',

      // ── AUTH ──
      login_heading: 'Sign In', login_no_account: "Don't have an account?",
      login_register_link: ' Create one free', login_email: 'Email address',
      login_email_placeholder: 'you@example.com', login_password: 'Password',
      login_forgot: 'Forgot password?', login_btn: 'Sign In',
      register_heading: 'Create Account', register_have_account: 'Already have an account?',
      register_login_link: ' Sign in', register_name: 'Full Name',
      register_email: 'Email Address', register_password: 'Password',
      register_confirm: 'Confirm Password', register_terms: 'I agree to the Terms and Privacy Policy',
      register_btn: 'Create Account',

      // ── BLOG ──
      nav_blog: 'Blog', blog_badge: 'Plant Knowledge', blog_title: 'Plant Wiki',
      blog_desc: 'Expert guides, species profiles, disease treatments and seasonal growing tips.',
      blog_cat_all: 'All Articles', blog_cat_care: 'Care Guides',
      blog_cat_disease: 'Plant Diseases', blog_cat_species: 'Species Profiles',
      blog_cat_seasonal: 'Seasonal Tips', blog_featured: 'Featured Article',
      blog_featured_title: 'The Complete Monstera Deliciosa Care Guide',
      blog_featured_excerpt: 'From watering schedules to propagation methods — the definitive guide to keeping your Monstera thriving.',
      blog_read_more: 'Read Article', blog_load_more: 'Load More Articles',

      // ── CHECKOUT ──
      checkout_step_address: 'Address', checkout_step_payment: 'Payment',
      checkout_step_confirm: 'Confirmation', checkout_delivery_title: 'Delivery Address',
      checkout_delivery_sub: 'Where should we send your plants?',
      checkout_first_name: 'First Name *', checkout_last_name: 'Last Name *',
      checkout_email: 'Email Address *', checkout_phone: 'Phone Number',
      checkout_address: 'Street Address *', checkout_city: 'City *',
      checkout_postcode: 'Postal Code', checkout_country: 'Country',
      checkout_notes: 'Delivery Notes (optional)',
      checkout_back_cart: 'Back to Cart', checkout_continue_payment: 'Continue to Payment',
      checkout_payment_title: 'Payment Method',
      checkout_payment_sub: 'All transactions are secure and encrypted',
      checkout_pay_card: 'Credit / Debit Card', checkout_pay_bank: 'Bank Transfer',
      checkout_pay_bank_note: 'Order ships after payment confirmed (1-2 days)',
      checkout_card_number: 'Card Number', checkout_card_expiry: 'Expiry Date',
      checkout_card_name: 'Name on Card',
      checkout_secure_note: 'This is a demo. No real payment is processed.',
      checkout_back_address: 'Back', checkout_place_order: 'Place Order',
      checkout_order_summary: 'Order Summary', checkout_subtotal: 'Subtotal',
      checkout_shipping: 'Shipping', checkout_total: 'Total',
      checkout_success_title: 'Order Confirmed!',
      checkout_order_number: 'Order #', checkout_continue_shopping: 'Continue Shopping',
      checkout_view_orders: 'View Orders',

      // ── PLANT DOCTOR NEW KEYS ──
      doctor_badge: 'AI-Powered', doctor_upload_title: 'Drop your plant photo here',
      doctor_upload_text: 'or click to browse from your device',
      doctor_upload_btn: 'Select Photo', doctor_formats: 'JPG, PNG, WEBP — Max 10MB',
      doctor_change_photo: 'Change Photo', doctor_analyze_btn: 'Analyze My Plant',
      doctor_analyzing: 'Analyzing your plant...',
      doctor_step_scan: 'Scanning leaf structure', doctor_step_color: 'Analyzing color patterns',
      doctor_step_disease: 'Checking for diseases', doctor_step_care: 'Generating care recommendations',
      label_how_it_works: 'Simple Process', title_how_it_works: 'How It Works',
      how_step1_title: 'Upload a Photo', how_step1_desc: 'Take a clear photo of your plant.',
      how_step2_title: 'AI Analyzes', how_step2_desc: 'PlantNet identifies your plant from millions of images.',
      how_step3_title: 'Get Results', how_step3_desc: 'Get identification, health, and care recommendations.',

      // ── MISC ──
      misc_plants: 'plants', misc_from: 'Starting from',
      misc_premium_collection: 'Premium Plant Collection',
      misc_new_label: 'NEW',

      // ── SHOP MARKETPLACE ──
      badge_bestseller: 'Best Seller', badge_sale: 'Sale', badge_new: 'New', badge_rare: 'Rare',
      shop_title: 'Our Plants', shop_showing: 'Showing', shop_plants: 'plants',
      shop_no_results_title: 'No plants found', shop_no_results_text: 'Try adjusting your filters.',
      shop_quick_view: 'Quick View', shop_save_later: 'Save',
      shop_in_stock: 'In Stock', shop_low_stock: 'Only {n} left', shop_out_stock: 'Out of Stock',
      filter_all: 'All Plants', filter_price: 'Price Range', filter_difficulty: 'Care Level',
      filter_pet_safe: 'Pet Safe Only', filter_show: 'Filters', filter_hide: 'Hide Filters',
      filter_clear: 'Clear All', filter_results: '{n} Results',
      filter_price_u25: 'Under €25', filter_price_25_50: '€25 – €50',
      filter_price_50_100: '€50 – €100', filter_price_o100: 'Over €100',
      sort_label: 'Sort by', sort_popular: 'Most Popular', sort_price_low: 'Price: Low → High',
      sort_price_high: 'Price: High → Low', sort_rating: 'Top Rated',
      difficulty_beginner: 'Beginner', difficulty_intermediate: 'Intermediate', difficulty_expert: 'Expert',

      // ── FOUNDER ──
      label_founder: 'Our Founder',
      founder_name: 'Ahmed Al-Rashid',
      founder_title: 'Founder & Chief Botanist',
      founder_alt: 'Ahmed Al-Rashid \u2014 Founder of Growers to go',
      founder_bio: 'Growers to go was born from a simple belief: that every person deserves the calm, beauty, and well-being that plants bring into a home. What started as a single market stall in Madrid in 2020 has grown into Spain\'s most trusted online plant studio, serving over 50,000 plant parents across Europe.',
      founder_quote: '"A plant is a living reminder that with a little care, beautiful things grow."',
    },

    es: {
      // ── NAVIGATION ──
      nav_home: 'Inicio', nav_shop: 'Tienda', nav_categories: 'Categorías ▾',
      nav_plant_care: 'Cuidado Vegetal', nav_gift_plants: 'Regalar Plantas',
      nav_corporate: 'Corporativo', nav_about: 'Nosotros', nav_contact: 'Contacto',
      nav_account: 'Mi Cuenta', nav_admin: 'Admin', nav_plant_doctor: 'Doctor Vegetal',
      nav_cart: 'Carrito',

      // ── HEADER / SEARCH ──
      header_subtitle: 'Estudio Botánico',
      search_placeholder: 'Buscar plantas...', search_no_results: 'No se encontraron plantas',
      aria_search: 'Buscar', aria_account: 'Cuenta', aria_cart: 'Carrito',
      aria_menu: 'Menú', aria_close: 'Cerrar', aria_dark_mode: 'Alternar modo oscuro',
      aria_prev: 'Anterior', aria_next: 'Siguiente', aria_back_top: 'Volver arriba',
      aria_remove_item: 'Eliminar artículo', aria_wishlist: 'Añadir a favoritos',
      aria_quick_view: 'Vista rápida', aria_grid_view: 'Vista cuadrícula', aria_list_view: 'Vista lista',
      aria_slide: 'Diapositiva {n}',

      // ── HERO ──
      hero_label: 'Colección Premium',
      hero_cta_shop: 'Comprar Ahora →', hero_cta_care: 'Guía de Cuidado',
      hero_scroll: 'Desplazar',

      // ── FEATURES BAR ──
      feat_shipping_title: 'Envío Gratis', feat_shipping_desc: 'En pedidos +€50',
      feat_guarantee_title: 'Garantía de Salud', feat_guarantee_desc: 'Garantía 30 días',
      feat_guides_title: 'Guías de Cuidado', feat_guides_desc: 'Consejos expertos incluidos',
      feat_eco_title: 'Empaque Ecológico', feat_eco_desc: '100% sostenible',

      // ── SECTION LABELS ──
      label_explore: 'Explorar', label_popular: 'Popular', label_fresh: 'Novedades',
      label_gift_exp: 'Experiencia de Regalo', label_free_tool: 'Herramienta Gratuita',
      label_what_say: 'Lo Que Dicen', label_follow: 'Síguenos',
      label_our_story: 'Nuestra Historia', label_our_mission: 'Nuestra Misión',
      label_our_values: 'Lo Que Defendemos', label_meet_team: 'Conoce al Equipo',
      label_get_in_touch: 'Contáctanos', label_services: 'Nuestros Servicios',
      label_plant_wiki: 'Wiki Vegetal', label_complete_look: 'Completa el Conjunto',
      label_you_may_like: 'También Te Puede Gustar',

      // ── SECTION TITLES ──
      title_shop_category: 'Comprar por Categoría',
      title_bestsellers: 'Más Vendidas',
      title_new_arrivals: 'Nuevas Llegadas',
      title_gift_sets: 'Sets de Regalo Curados',
      title_plant_doctor: 'Doctor Vegetal IA',
      title_customer_stories: 'Historias de Clientes',
      title_newsletter: 'Únete al Club de Amantes de las Plantas',
      title_instagram: '#GrowersToGoVida',
      title_about: 'Sobre Growers to go',
      title_making_easy: 'Haciendo Fácil el Cuidado Vegetal',
      title_our_values: 'Nuestros Valores',
      title_green_team: 'El Equipo Verde',
      title_contact: 'Contáctanos',
      title_corporate: 'Soluciones Verdes Corporativas',
      title_what_offer: 'Lo Que Ofrecemos',
      title_care_guide: 'Guía de Cuidado Vegetal',
      title_ai_doctor: 'Doctor Vegetal IA',
      title_gift_builder: 'Crea Tu Regalo',
      title_shopping_cart: 'Carrito de Compras',
      title_my_orders: 'Mis Pedidos',
      title_my_wishlist: 'Mis Favoritos',
      title_saved_addr: 'Direcciones Guardadas',
      title_reminders: 'Recordatorios de Cuidado',
      title_account_settings: 'Ajustes de Cuenta',
      title_accessories: 'Accesorios y Complementos',
      title_related: 'Plantas Relacionadas',
      title_admin: 'Panel de Control',
      title_ready_green: '¿Listo para Ser Verde?',

      // ── SECTION SUBTITLES ──
      sub_categories: 'Encuentra la planta perfecta para tu espacio, estilo de vida y experiencia',
      sub_bestsellers: 'Las plantas favoritas de nuestros clientes',
      sub_arrivals: 'Recién llegadas: las últimas incorporaciones a nuestro invernadero',
      sub_gifts: 'Combinaciones pensadas para cada ocasión',
      sub_doctor_home: 'Sube una foto de tu planta y obtén diagnóstico instantáneo, consejos de cuidado y recomendaciones de tratamiento con IA.',
      sub_testimonials: 'Experiencias reales de nuestra comunidad vegetal',
      sub_newsletter: 'Obtén 10% de descuento en tu primer pedido + consejos exclusivos cada semana.',
      sub_instagram: 'Etiquétanos para tener la oportunidad de aparecer',
      sub_about: 'Nacida de la pasión por las plantas y el diseño moderno, Growers to go tiene la misión de llevar la naturaleza a cada espacio.',
      sub_care: 'Todo lo que necesitas para que tus plantas prosperen',
      sub_contact: '¿Tienes una pregunta? Nos encantaría saber de ti.',
      sub_corporate: 'Transforma tu entorno laboral con soluciones vegetales curadas. Desde plantas de escritorio hasta diseño verde completo de oficinas.',
      sub_corp_cta: 'Obtén un presupuesto personalizado para tu oficina. Nuestro equipo visitará tu espacio y creará un plan de plantas a medida.',

      // ── BUTTONS ──
      btn_shop_now: 'Comprar Ahora →', btn_add_cart: 'Añadir al Carrito',
      btn_add_cart_icon: '🛒 Añadir al Carrito',
      btn_view_all: 'Ver Todas →', btn_build_gift: 'Crea Tu Regalo',
      btn_try_doctor: 'Probar Doctor Vegetal →', btn_subscribe: 'Suscribirse',
      btn_start_shopping: 'Empezar a Comprar →', btn_checkout: 'Proceder al Pago →',
      btn_apply: 'Aplicar', btn_send_message: 'Enviar Mensaje →',
      btn_save_changes: 'Guardar Cambios', btn_request_quote: 'Solicitar Presupuesto →',
      btn_contact_us: 'Contáctanos', btn_browse_plants: 'Explorar Plantas',
      btn_read_more: 'Leer Más →', btn_upload_another: 'Subir Otra Foto',
      btn_next_pot: 'Siguiente: Elegir Maceta →', btn_next_extras: 'Siguiente: Añadir Extras →',
      btn_back: '← Atrás', btn_add_gift_cart: '🎁 Añadir Regalo al Carrito',
      btn_edit: 'Editar', btn_continue: 'Seguir Comprando',

      // ── SHOP PAGE ──
      shop_title: 'Tienda', shop_filters: 'Filtros', shop_clear_all: 'Limpiar Todo',
      shop_category: 'Categoría', shop_indoor: 'Plantas de Interior', shop_outdoor: 'Plantas de Exterior',
      shop_succulents: 'Suculentas y Cactus', shop_rare: 'Exóticas Raras',
      shop_light_req: 'Requerimiento de Luz', shop_low_light: 'Poca Luz',
      shop_indirect: 'Luz Indirecta', shop_bright: 'Luz Brillante', shop_full_sun: 'Sol Pleno',
      shop_watering: 'Riego', shop_water_low: 'Bajo', shop_water_mod: 'Moderado',
      shop_water_freq: 'Frecuente',
      shop_difficulty: 'Dificultad', shop_beginner: 'Principiante',
      shop_intermediate: 'Intermedio', shop_expert: 'Experto',
      shop_size: 'Tamaño', shop_size_sm: 'Pequeña (Escritorio)', shop_size_md: 'Mediana',
      shop_size_lg: 'Grande (Decorativa)',
      shop_specialty: 'Especialidad', shop_air_purify: 'Purificadora de Aire', shop_pet_safe: 'Segura para Mascotas',
      shop_price: 'Rango de Precio',
      shop_showing: 'Mostrando', shop_plants: 'plantas',
      shop_sort_best: 'Más Vendidas', shop_sort_new: 'Más Nuevas',
      shop_sort_price_low: 'Precio: Menor → Mayor', shop_sort_price_high: 'Precio: Mayor → Menor',
      shop_sort_rating: 'Valoración', shop_sort_diff: 'Dificultad: Fácil → Difícil',
      shop_sort_name: 'Nombre: A → Z',
      shop_mobile_filters: 'Filtros',
      shop_no_results_title: 'No se encontraron plantas',
      shop_no_results_text: 'Intenta ajustar tus filtros',

      // ── PRODUCT PAGE ──
      product_reviews: 'reseñas', product_tax: 'Impuestos incluidos. Envío calculado al finalizar.',
      product_zoom: 'Pasa el cursor para ampliar', product_custom_pot: 'Personaliza Tu Maceta',
      product_material: 'Material', product_color: 'Color',
      product_ceramic: 'Cerámica', product_terracotta: 'Terracota',
      product_concrete: 'Concreto', product_glass: 'Vidrio',
      product_details: 'Detalles de la Planta', product_care_tab: 'Guía de Cuidado',
      product_reviews_tab: 'Reseñas',
      product_family: 'Familia', product_origin: 'Origen',
      product_growth: 'Velocidad de crecimiento', product_max_height: 'Altura máxima',
      product_temperature: 'Temperatura', product_difficulty: 'Dificultad',
      care_water: 'Riego', care_light: 'Luz', care_humidity: 'Humedad', care_pet: 'Mascotas',
      care_yes: 'Sí', care_no: 'No',

      // ── CART ──
      cart_title: 'Carrito de Compras', cart_empty_title: 'Tu Carrito Está Vacío',
      cart_empty_text: 'Parece que aún no has añadido plantas. Explora nuestra colección y encuentra tu compañero verde perfecto.',
      cart_order_summary: 'Resumen del Pedido',
      cart_subtotal: 'Subtotal', cart_shipping: 'Envío', cart_total: 'Total',
      cart_free: 'Gratis', cart_secure: 'Pago seguro garantizado',
      cart_promo_placeholder: 'Código de descuento', cart_variant: 'Maceta cerámica • Blanca',
      cart_coming_soon: 'Próximamente',
      cart_coming_soon_sub: 'El pago estará disponible pronto',

      // ── GIFT BUILDER ──
      gb_choose_plant: 'Elegir Planta', gb_choose_pot: 'Elegir Maceta', gb_add_extras: 'Añadir Extras',
      gb_step1_title: 'Elige una Planta', gb_step1_sub: 'Selecciona la planta perfecta para tu regalo',
      gb_step2_title: 'Elige un Estilo de Maceta', gb_step2_sub: 'Selecciona el empaque para tu regalo',
      gb_step3_title: 'Añade Extras', gb_step3_sub: 'Haz tu regalo extra especial',
      gb_ceramic: 'Cerámica Blanca', gb_terracotta: 'Terracota', gb_gift_box: 'Caja de Regalo',
      gb_chocolates: 'Chocolates Artesanales', gb_candle: 'Vela Aromática', gb_card: 'Tarjeta Personal',
      gb_message_ph: 'Escribe un mensaje personal para el destinatario...',
      gb_summary: 'Resumen del Regalo', gb_select_plant: 'Selecciona una planta primero',
      gb_select_pot: 'Elige un estilo de maceta primero',
      gb_gift_created: '¡Regalo Creado!', gb_gift_added: 'Tu regalo ha sido añadido al carrito',

      // ── PLANT DOCTOR ──
      pd_title: 'Doctor Vegetal IA',
      pd_subtitle: 'Sube una foto de tu planta y nuestra IA analizará el color, manchas, amarillamiento y caída de las hojas para ofrecer diagnóstico y consejos de cuidado.',
      pd_drop_title: 'Arrastra tu foto de planta aquí',
      pd_drop_text: 'o haz clic para explorar · JPG, PNG hasta 10MB',
      pd_upload_another: 'Subir Otra Foto',
      pd_analyzing: 'Analizando tu planta...',
      pd_step1: 'Escaneando estructura foliar', pd_step2: 'Analizando patrones de color',
      pd_step3: 'Verificando enfermedades', pd_step4: 'Generando consejos de cuidado',
      pd_api_prompt: 'Ingresa tu clave API de Anthropic para usar el diagnóstico IA:',
      pd_api_missing: 'Se requiere clave API para diagnóstico IA',
      pd_error: 'El análisis falló. Inténtalo de nuevo.',
      pd_no_api_title: 'Modo Demo',
      pd_no_api_text: 'Ingresa tu clave API para diagnóstico IA real, o ve este resultado demo.',
      pd_powered: 'Impulsado por Claude IA',

      // ── PLANT CARE PAGE ──
      pc_water_title: 'La Guía Definitiva de Riego',
      pc_water_text: 'Aprende los signos de exceso y falta de riego. Domina el arte de mantener tus plantas perfectamente hidratadas.',
      pc_light_title: 'Entendiendo los Requisitos de Luz',
      pc_light_text: 'Directa, indirecta, poca luz — ¿qué significa todo esto? Una guía completa sobre iluminación vegetal.',
      pc_repot_title: 'Cuándo y Cómo Trasplantar',
      pc_repot_text: 'Conoce las señales de que tu planta necesita un espacio más grande y aprende la técnica de trasplante paso a paso.',
      pc_air_title: 'Mejores Plantas Purificadoras',
      pc_air_text: 'Plantas aprobadas por la NASA que limpian el aire. La ciencia detrás de la purificación vegetal.',
      pc_pet_title: 'Guía de Plantas Seguras para Mascotas',
      pc_pet_text: 'Mantén a tus mascotas seguras. Lista completa de plantas no tóxicas seguras para gatos y perros.',
      pc_disease_title: 'Enfermedades Comunes y Soluciones',
      pc_disease_text: 'Identifica amarillamiento, manchas, caída y más. Diagnóstico rápido y tratamiento para problemas vegetales.',
      pc_basics: 'Básicos', pc_essentials: 'Esenciales', pc_advanced: 'Avanzado',
      pc_health: 'Salud', pc_safety: 'Seguridad', pc_disease: 'Enfermedad',

      // ── ABOUT ──
      about_mission_p1: 'Creemos que todos merecen la alegría de vivir con plantas. Por eso seleccionamos cada planta a mano, proporcionamos guías de cuidado experto y ofrecemos garantía de salud de 30 días.',
      about_mission_p2: 'Fundada en 2020 en Madrid, Growers to go ha crecido de un pequeño puesto en el mercado a la principal tienda online de plantas de España, sirviendo a más de 50.000 padres de plantas en Europa.',
      about_customers: 'Clientes Felices', about_varieties: 'Variedades de Plantas',
      about_rating: 'Valoración Media',
      about_sustainability: 'Sostenibilidad',
      about_sustainability_text: 'Embalaje 100% ecológico, entrega con huella de carbono neutral y alianzas con productores locales.',
      about_community: 'Comunidad',
      about_community_text: 'Construyendo una comunidad global de amantes de las plantas a través de educación, eventos y conocimiento compartido.',
      about_quality: 'Calidad',
      about_quality_text: 'Cada planta es inspeccionada a mano y cuidada por nuestro equipo experto antes de enviarse a tu puerta.',
      about_role1: 'Fundadora y CEO', about_role2: 'Botánico Principal',
      about_role3: 'Directora de Diseño', about_role4: 'Líder Técnico',

      // ── CONTACT ──
      contact_first: 'Nombre', contact_last: 'Apellido', contact_email: 'Correo Electrónico',
      contact_subject: 'Asunto', contact_message: 'Mensaje',
      contact_msg_ph: 'Cuéntanos cómo podemos ayudar...',
      contact_general: 'Consulta General', contact_order: 'Soporte de Pedidos',
      contact_care_q: 'Pregunta de Cuidado', contact_corp: 'Alianza Corporativa',
      contact_wholesale: 'Mayorista',
      contact_info: 'Información de Contacto',
      contact_address: 'Dirección', contact_phone: 'Teléfono', contact_hours: 'Horario',
      contact_sent: '¡Mensaje Enviado!', contact_sent_text: 'Te responderemos en 24 horas.',

      // ── CORPORATE ──
      corp_office: 'Diseño Vegetal de Oficinas',
      corp_office_text: 'Diseño verde completo para oficinas, lobbies, salas de reuniones y coworkings adaptado a tu marca.',
      corp_gifts: 'Paquetes de Regalo Corporativo',
      corp_gifts_text: 'Regalos de plantas premium para empleados, clientes y socios con marca personalizada y mensajes personales.',
      corp_bulk: 'Pedidos al por Mayor',
      corp_bulk_text: 'Descuentos por volumen en pedidos de +20 plantas. Gestor de cuenta dedicado y entrega prioritaria.',
      corp_offices: 'Oficinas Atendidas', corp_delivered: 'Plantas Entregadas',
      corp_satisfaction: 'Satisfacción del Cliente', corp_support: 'Soporte Disponible',

      // ── ACCOUNT ──
      acct_orders: 'Pedidos', acct_wishlist: 'Favoritos', acct_addresses: 'Direcciones',
      acct_reminders: 'Recordatorios', acct_settings: 'Ajustes',
      acct_full_name: 'Nombre Completo', acct_language: 'Idioma',
      acct_saved: '¡Guardado!', acct_saved_text: 'Tus ajustes han sido actualizados',
      acct_empty_wish: 'Tu lista de favoritos está vacía.', acct_browse: 'Explorar plantas',
      acct_delivered: 'Entregado', acct_shipping: 'En Envío',
      acct_items: 'artículos', acct_item: 'artículo',
      acct_home: 'Hogar', acct_due_soon: 'Próximo', acct_on_track: 'Al Día',

      // ── ADMIN ──
      admin_revenue: 'Ingresos', admin_orders_today: 'Pedidos Hoy',
      admin_active_products: 'Productos Activos', admin_low_stock: 'Alertas de Stock',
      admin_vs_month: '↑ 12.5% vs mes anterior', admin_vs_yesterday: '↑ 8.2% vs ayer',
      admin_this_week: '+12 esta semana', admin_attention: 'Necesita atención',
      admin_revenue_overview: 'Resumen de Ingresos', admin_sales_cat: 'Ventas por Categoría',
      admin_top_products: 'Productos Destacados', admin_recent_orders: 'Pedidos Recientes',
      admin_product: 'Producto', admin_category: 'Categoría', admin_price: 'Precio',
      admin_stock: 'Stock', admin_rating_col: 'Valoración', admin_actions: 'Acciones',
      admin_order_id: 'ID Pedido', admin_customer: 'Cliente',
      admin_items_col: 'Artículos', admin_total: 'Total', admin_date: 'Fecha',
      admin_status: 'Estado',
      admin_in_stock: 'En Stock', admin_low: 'Stock Bajo', admin_critical: 'Crítico',
      status_delivered: 'Entregado', status_shipping: 'En Envío', status_processing: 'Procesando',

      // ── FOOTER ──
      footer_tagline: 'Llevando la naturaleza a los espacios modernos desde 2020.',
      footer_categories: 'Categorías', footer_support: 'Soporte', footer_contact: 'Contacto',
      footer_indoor: 'Plantas de Interior', footer_outdoor: 'Plantas de Exterior',
      footer_succulents: 'Suculentas', footer_shipping: 'Envíos',
      footer_returns: 'Devoluciones', footer_faq: 'FAQ',
      footer_secure: 'Pago Seguro', footer_stripe: 'Stripe & PayPal',
      footer_guarantee: 'Garantía 30 Días', footer_terms: 'Términos',
      footer_privacy: 'Privacidad', footer_cookie: 'Política de Cookies',
      footer_copyright: '\u00a9 2025 Growers to go. Todos los derechos reservados.',
      footer_nl_title: 'Mantente Conectado',
      footer_nl_text: 'Suscríbete para consejos de cuidado y ofertas exclusivas',
      footer_nl_placeholder: 'Tu correo electrónico', footer_nl_btn: 'Unirse',
      footer_nl_subscribed: '¡Suscrito!', footer_nl_welcome: '¡Bienvenido!',

      // ── TOASTS ──
      toast_cart_added: '¡Añadido al Carrito!', toast_cart_removed: 'Eliminado del Carrito',
      toast_wish_added: '¡Añadido a Favoritos!', toast_wish_removed: 'Eliminado de Favoritos',
      toast_subscribed: '¡Suscrito!', toast_subscribed_sub: 'Bienvenido al Club de Amantes de las Plantas',

      // ── BREADCRUMBS ──
      breadcrumb_home: 'Inicio',

      // ── AUTH ──
      login_heading: 'Iniciar Sesión', login_no_account: '¿No tienes cuenta?',
      login_register_link: ' Crear una gratis', login_email: 'Correo electrónico',
      login_email_placeholder: 'tu@ejemplo.com', login_password: 'Contraseña',
      login_forgot: '¿Olvidaste tu contraseña?', login_btn: 'Iniciar Sesión',
      register_heading: 'Crear Cuenta', register_have_account: '¿Ya tienes cuenta?',
      register_login_link: ' Iniciar sesión', register_name: 'Nombre Completo',
      register_email: 'Correo Electrónico', register_password: 'Contraseña',
      register_confirm: 'Confirmar Contraseña', register_terms: 'Acepto los Términos y Política de Privacidad',
      register_btn: 'Crear Cuenta',

      // ── BLOG ──
      nav_blog: 'Blog', blog_badge: 'Conocimiento Vegetal', blog_title: 'Wiki Vegetal',
      blog_desc: 'Guías expertas, perfiles de especies, enfermedades y consejos de temporada.',
      blog_cat_all: 'Todos los Artículos', blog_cat_care: 'Guías de Cuidado',
      blog_cat_disease: 'Enfermedades', blog_cat_species: 'Perfiles de Especies',
      blog_cat_seasonal: 'Consejos de Temporada', blog_featured: 'Artículo Destacado',
      blog_featured_title: 'La Guía Completa de Cuidado de Monstera Deliciosa',
      blog_featured_excerpt: 'Desde horarios de riego hasta métodos de propagación — la guía definitiva.',
      blog_read_more: 'Leer Artículo', blog_load_more: 'Cargar Más Artículos',

      // ── CHECKOUT ──
      checkout_step_address: 'Dirección', checkout_step_payment: 'Pago',
      checkout_step_confirm: 'Confirmación', checkout_delivery_title: 'Dirección de Entrega',
      checkout_delivery_sub: '¿Dónde enviamos tus plantas?',
      checkout_first_name: 'Nombre *', checkout_last_name: 'Apellido *',
      checkout_email: 'Correo Electrónico *', checkout_phone: 'Teléfono',
      checkout_address: 'Dirección *', checkout_city: 'Ciudad *',
      checkout_postcode: 'Código Postal', checkout_country: 'País',
      checkout_notes: 'Notas de entrega (opcional)',
      checkout_back_cart: 'Volver al Carrito', checkout_continue_payment: 'Continuar al Pago',
      checkout_payment_title: 'Método de Pago',
      checkout_payment_sub: 'Todas las transacciones son seguras y encriptadas',
      checkout_pay_card: 'Tarjeta de Crédito / Débito', checkout_pay_bank: 'Transferencia Bancaria',
      checkout_pay_bank_note: 'El pedido se envía tras confirmar el pago (1-2 días)',
      checkout_card_number: 'Número de Tarjeta', checkout_card_expiry: 'Fecha de Vencimiento',
      checkout_card_name: 'Nombre en la Tarjeta',
      checkout_secure_note: 'Esta es una demo. No se procesa ningún pago real.',
      checkout_back_address: 'Atrás', checkout_place_order: 'Realizar Pedido',
      checkout_order_summary: 'Resumen del Pedido', checkout_subtotal: 'Subtotal',
      checkout_shipping: 'Envío', checkout_total: 'Total',
      checkout_success_title: '¡Pedido Confirmado!',
      checkout_order_number: 'Pedido #', checkout_continue_shopping: 'Seguir Comprando',
      checkout_view_orders: 'Ver Pedidos',

      // ── PLANT DOCTOR NEW KEYS ──
      doctor_badge: 'Con IA', doctor_upload_title: 'Arrastra tu foto de planta aquí',
      doctor_upload_text: 'o haz clic para explorar desde tu dispositivo',
      doctor_upload_btn: 'Seleccionar Foto', doctor_formats: 'JPG, PNG, WEBP — Máx. 10MB',
      doctor_change_photo: 'Cambiar Foto', doctor_analyze_btn: 'Analizar mi Planta',
      doctor_analyzing: 'Analizando tu planta...',
      doctor_step_scan: 'Escaneando estructura foliar', doctor_step_color: 'Analizando patrones de color',
      doctor_step_disease: 'Verificando enfermedades', doctor_step_care: 'Generando recomendaciones',
      label_how_it_works: 'Proceso Simple', title_how_it_works: 'Cómo Funciona',
      how_step1_title: 'Sube una Foto', how_step1_desc: 'Toma una foto clara de tu planta.',
      how_step2_title: 'La IA Analiza', how_step2_desc: 'PlantNet identifica tu planta de millones de imágenes.',
      how_step3_title: 'Obtén Resultados', how_step3_desc: 'Identidad, salud y recomendaciones de cuidado.',

      // ── MISC ──
      misc_plants: 'plantas', misc_from: 'Desde',
      misc_premium_collection: 'Colección Premium',
      misc_new_label: 'NUEVO',

      // ── SHOP MARKETPLACE ──
      badge_bestseller: 'Más Vendido', badge_sale: 'Oferta', badge_new: 'Nuevo', badge_rare: 'Raro',
      shop_title: 'Nuestras Plantas', shop_showing: 'Mostrando', shop_plants: 'plantas',
      shop_no_results_title: 'No se encontraron plantas', shop_no_results_text: 'Intenta ajustar tus filtros.',
      shop_quick_view: 'Vista Rápida', shop_save_later: 'Guardar',
      shop_in_stock: 'En Stock', shop_low_stock: 'Solo quedan {n}', shop_out_stock: 'Sin Stock',
      filter_all: 'Todas las Plantas', filter_price: 'Rango de Precio', filter_difficulty: 'Nivel de Cuidado',
      filter_pet_safe: 'Solo Aptas para Mascotas', filter_show: 'Filtros', filter_hide: 'Ocultar Filtros',
      filter_clear: 'Borrar Todo', filter_results: '{n} Resultados',
      filter_price_u25: 'Menos de 25€', filter_price_25_50: '25€ – 50€',
      filter_price_50_100: '50€ – 100€', filter_price_o100: 'Más de 100€',
      sort_label: 'Ordenar por', sort_popular: 'Más Popular', sort_price_low: 'Precio: Menor a Mayor',
      sort_price_high: 'Precio: Mayor a Menor', sort_rating: 'Mejor Valoradas',
      difficulty_beginner: 'Principiante', difficulty_intermediate: 'Intermedio', difficulty_expert: 'Experto',

      // ── FOUNDER ──
      label_founder: 'Nuestro Fundador',
      founder_name: 'Ahmed Al-Rashid',
      founder_title: 'Fundador y Botánico Jefe',
      founder_alt: 'Ahmed Al-Rashid — Fundador de Growers to go',
      founder_bio: 'Growers to go nació de una creencia sencilla: que toda persona merece la calma, la belleza y el bienestar que las plantas aportan al hogar. Lo que empezó como un pequeño puesto de mercado en Madrid en 2020 se ha convertido en el estudio de plantas online más confiable de España, con más de 50.000 clientes en toda Europa.',
      founder_quote: '"Una planta es un recordatorio vivo de que con un poco de cuidado, las cosas hermosas crecen."',
    }
  };

  let currentLang = localStorage.getItem('growers-lang') || 'en';

  function t(key, vars) {
    let str = translations[currentLang]?.[key]
           || translations['en']?.[key]
           || key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
      });
    }
    return str;
  }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('growers-lang', lang);
    document.documentElement.lang = lang;
    // Update ALL lang switcher buttons (header + mobile nav)
    document.querySelectorAll('[data-lang]').forEach(btn => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
    // Re-render the current page in the new language (full page re-draw)
    // This ensures JS-generated content also switches language immediately
    if (typeof Router !== 'undefined' && typeof Router.resolve === 'function') {
      Router._langChange = true; // Signal router to preserve scroll position
      Router.resolve();
    } else if (typeof PageTranslator !== 'undefined') {
      // Fallback: just translate static [data-i18n] elements
      PageTranslator.translate();
    }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function getLang() { return currentLang; }

  function init() {
    // Bind all lang switcher buttons
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    // Set initial document lang
    document.documentElement.lang = currentLang;
    // Apply translations if not English
    if (typeof PageTranslator !== 'undefined') {
      PageTranslator.translate();
    }
  }

  return { t, setLang, getLang, init, translations };
})();

window.I18n = I18n;
