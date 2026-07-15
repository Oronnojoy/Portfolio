(function () {
    'use strict';

    const ADMIN_USER = 'admin';
    const ADMIN_PASS = 'admin123';
    const STORAGE_PREFIX = 'smm_';

    const defaultServices = [
        { id: 1, icon: 'fa-chart-line', title: 'Social Media Growth', desc: 'Organic and paid strategies to grow your follower base and engagement across all major platforms.' },
        { id: 2, icon: 'fa-briefcase', title: 'Professional Business Setup', desc: 'Complete business profile creation and optimization for a professional online presence.' },
        { id: 3, icon: 'fa-adversal', title: 'Meta Ads Management', desc: 'Targeted Facebook and Instagram ad campaigns optimized for conversions and ROI.' },
        { id: 4, icon: 'fa-code', title: 'Pixel Setup', desc: 'Meta Pixel installation, event tracking, and audience building for retargeting campaigns.' },
        { id: 5, icon: 'fa-calendar-check', title: 'Content Planning', desc: 'Strategic content calendars tailored to your brand voice and marketing goals.' },
        { id: 6, icon: 'fa-store', title: 'Google My Business Setup', desc: 'GMB profile optimization, verification, and management for local search visibility.' },
        { id: 7, icon: 'fa-palette', title: 'Social Media Content Design', desc: 'Eye-catching graphics, videos, and carousels that stop the scroll and drive engagement.' }
    ];

    const defaultPackages = [
        { id: 1, name: 'Startup Package', desc: 'Perfect for new businesses and startups looking to establish their online presence.', price: '৳15,000', period: '/month', featured: false, features: ['Social Media Profile Setup (3 Platforms)', '12 Professional Posts per Month', 'Basic Content Strategy', 'Hashtag Research', 'Monthly Performance Report', 'Email Support'] },
        { id: 2, name: 'Growth Package', desc: 'For established businesses ready to scale with advanced marketing strategies.', price: '৳35,000', period: '/month', featured: true, features: ['Everything in Startup Package', 'Meta Ads Management (2 Campaigns)', 'Pixel Setup & Tracking', '20 Premium Posts per Month', 'Google My Business Management', 'Weekly Performance Reports', 'Priority Support & Consultation', 'A/B Testing & Optimization'] }
    ];

    const defaultTestimonials = [
        { id: 1, name: 'Sarah Rahman', role: 'CEO, StyleHub BD', text: 'Their social media strategy transformed our online presence. Our engagement rate has increased by 300% in just 3 months. Highly recommended!', color: '#2563eb' },
        { id: 2, name: 'Kamal Hossain', role: 'Owner, Taste of Dhaka', text: 'The Google My Business setup alone brought us 50+ new customers in the first month. Professional service with real results.', color: '#10b981' },
        { id: 3, name: 'Nusrat Jahan', role: 'Founder, Glamour Boutique', text: 'Their Meta Ads management doubled our sales within the first campaign. The team truly understands the Bangladeshi market.', color: '#8b5cf6' },
        { id: 4, name: 'Rafi Islam', role: 'Director, TechSolve Ltd', text: 'From content planning to pixel setup, they handled everything flawlessly. Our ROI has never been better.', color: '#f59e0b' }
    ];

    function getData(key, defaults) {
        try {
            const stored = localStorage.getItem(STORAGE_PREFIX + key);
            return stored ? JSON.parse(stored) : defaults;
        } catch { return defaults; }
    }

    function setData(key, data) {
        localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
    }

    function generateId() { return Date.now() + Math.floor(Math.random() * 1000); }

    let editingId = null;
    let editingType = null;

    function isLoggedIn() { return sessionStorage.getItem('smm_admin') === 'true'; }

    function requireAuth() {
        if (!isLoggedIn()) {
            document.getElementById('adminLogin').style.display = 'flex';
            document.getElementById('adminDashboard').style.display = 'none';
            return false;
        }
        document.getElementById('adminLogin').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'flex';
        return true;
    }

    function updateClock() {
        const el = document.getElementById('adminTime');
        if (el) el.textContent = new Date().toLocaleString();
    }

    function initLogin() {
        const form = document.getElementById('loginForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('loginUser').value.trim();
            const pass = document.getElementById('loginPass').value.trim();
            if (user === ADMIN_USER && pass === ADMIN_PASS) {
                sessionStorage.setItem('smm_admin', 'true');
                requireAuth();
                renderAll();
            } else {
                alert('Invalid username or password. Try admin / admin123');
            }
        });
    }

    function initLogout() {
        document.getElementById('logoutBtn').addEventListener('click', () => {
            sessionStorage.removeItem('smm_admin');
            document.getElementById('adminLogin').style.display = 'flex';
            document.getElementById('adminDashboard').style.display = 'none';
        });
    }

    function initSidebar() {
        document.querySelectorAll('.sidebar-link[data-tab]').forEach(link => {
            link.addEventListener('click', () => {
                document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
                const tab = document.getElementById('tab-' + link.dataset.tab);
                if (tab) tab.classList.add('active');
                document.getElementById('pageTitle').textContent = link.textContent.trim();
                document.getElementById('adminSidebar').classList.remove('open');
            });
        });

        document.getElementById('sidebarToggle').addEventListener('click', () => {
            document.getElementById('adminSidebar').classList.toggle('open');
        });
    }

    function renderStats() {
        const services = getData('services', defaultServices);
        const packages = getData('packages', defaultPackages);
        const testimonials = getData('testimonials', defaultTestimonials);
        const inquiries = getData('inquiries', []);
        document.getElementById('statServices').textContent = services.length;
        document.getElementById('statPackages').textContent = packages.length;
        document.getElementById('statTestimonials').textContent = testimonials.length;
        document.getElementById('statInquiries').textContent = inquiries.length;
        document.getElementById('statUnread').textContent = inquiries.filter(i => !i.read).length;
    }

    function renderServicesTable() {
        const tbody = document.getElementById('servicesTableBody');
        const services = getData('services', defaultServices);
        tbody.innerHTML = services.map(s => `
            <tr>
                <td><i class="fas ${s.icon}" style="color:var(--primary);font-size:1.2rem;"></i></td>
                <td><strong>${s.title}</strong></td>
                <td style="color:var(--text-secondary);max-width:300px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.desc}</td>
                <td>
                    <div class="actions">
                        <button class="btn-edit" onclick="editItem('services', ${s.id})"><i class="fas fa-edit"></i></button>
                        <button class="btn-delete" onclick="deleteItem('services', ${s.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function renderPackagesTable() {
        const tbody = document.getElementById('packagesTableBody');
        const packages = getData('packages', defaultPackages);
        tbody.innerHTML = packages.map(p => `
            <tr>
                <td><strong>${p.name}</strong></td>
                <td>${p.price}${p.period}</td>
                <td style="color:var(--text-secondary);max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.features.join(', ')}</td>
                <td>${p.featured ? '<span class="status-badge read">Yes</span>' : '<span class="status-badge unread">No</span>'}</td>
                <td>
                    <div class="actions">
                        <button class="btn-edit" onclick="editItem('packages', ${p.id})"><i class="fas fa-edit"></i></button>
                        <button class="btn-delete" onclick="deleteItem('packages', ${p.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function renderTestimonialsTable() {
        const tbody = document.getElementById('testimonialsTableBody');
        const testimonials = getData('testimonials', defaultTestimonials);
        tbody.innerHTML = testimonials.map(t => `
            <tr>
                <td><strong>${t.name}</strong></td>
                <td style="color:var(--text-secondary);">${t.role}</td>
                <td style="color:var(--text-secondary);max-width:250px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.text}</td>
                <td>
                    <div class="actions">
                        <button class="btn-edit" onclick="editItem('testimonials', ${t.id})"><i class="fas fa-edit"></i></button>
                        <button class="btn-delete" onclick="deleteItem('testimonials', ${t.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function renderInquiriesTable() {
        const tbody = document.getElementById('inquiriesTableBody');
        const inquiries = getData('inquiries', []);
        if (inquiries.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--text-secondary);">No inquiries yet.</td></tr>';
            return;
        }
        tbody.innerHTML = inquiries.slice().reverse().map(i => `
            <tr>
                <td><strong>${i.name}</strong></td>
                <td><a href="mailto:${i.email}" style="color:var(--primary);">${i.email}</a></td>
                <td>${i.phone || '-'}</td>
                <td>${i.service || '-'}</td>
                <td><span class="inquiry-text" title="${i.message}">${i.message}</span></td>
                <td style="font-size:0.8rem;color:var(--text-secondary);">${new Date(i.date).toLocaleDateString()}</td>
                <td><span class="status-badge ${i.read ? 'read' : 'unread'}">${i.read ? 'Read' : 'New'}</span></td>
                <td>
                    <div class="actions">
                        <button class="btn-view" onclick="toggleRead(${i.id})" title="Toggle read status"><i class="fas ${i.read ? 'fa-envelope' : 'fa-envelope-open'}"></i></button>
                        <button class="btn-delete" onclick="deleteInquiry(${i.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function renderRecentInquiries() {
        const tbody = document.getElementById('recentInquiriesBody');
        const inquiries = getData('inquiries', []);
        const recent = inquiries.slice().reverse().slice(0, 5);
        if (recent.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--text-secondary);">No inquiries yet.</td></tr>';
            return;
        }
        tbody.innerHTML = recent.map(i => `
            <tr>
                <td>${i.name}</td>
                <td>${i.email}</td>
                <td>${i.service || '-'}</td>
                <td style="font-size:0.8rem;color:var(--text-secondary);">${new Date(i.date).toLocaleDateString()}</td>
                <td><span class="status-badge ${i.read ? 'read' : 'unread'}">${i.read ? 'Read' : 'New'}</span></td>
            </tr>
        `).join('');
    }

    function renderAll() {
        renderStats();
        renderServicesTable();
        renderPackagesTable();
        renderTestimonialsTable();
        renderInquiriesTable();
        renderRecentInquiries();
    }

    function openModal(title, content) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = content;
        document.getElementById('modalOverlay').classList.add('active');
    }

    function closeModal() {
        document.getElementById('modalOverlay').classList.remove('active');
        editingId = null;
        editingType = null;
    }

    function initModal() {
        document.getElementById('modalClose').addEventListener('click', closeModal);
        document.getElementById('modalCancel').addEventListener('click', closeModal);
        document.getElementById('modalOverlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeModal();
        });
        document.getElementById('modalSave').addEventListener('click', saveModal);
    }

    function saveModal() {
        if (!editingType) return;
        const form = document.getElementById('modalForm');
        if (!form) return;
        const data = new FormData(form);
        const obj = Object.fromEntries(data.entries());

        if (editingType === 'services') {
            if (!obj.title || !obj.desc) { alert('Title and description are required.'); return; }
            let services = getData('services', defaultServices);
            if (editingId) {
                const idx = services.findIndex(s => s.id === editingId);
                if (idx > -1) { services[idx] = { ...services[idx], icon: obj.icon, title: obj.title, desc: obj.desc }; }
            } else {
                services.push({ id: generateId(), icon: obj.icon, title: obj.title, desc: obj.desc });
            }
            setData('services', services);
        } else if (editingType === 'packages') {
            if (!obj.name || !obj.price) { alert('Name and price are required.'); return; }
            const features = obj.features ? obj.features.split('\n').map(f => f.trim()).filter(Boolean) : [];
            let packages = getData('packages', defaultPackages);
            if (editingId) {
                const idx = packages.findIndex(p => p.id === editingId);
                if (idx > -1) { packages[idx] = { ...packages[idx], name: obj.name, desc: obj.desc, price: obj.price, period: obj.period, featured: obj.featured === 'on', features }; }
            } else {
                packages.push({ id: generateId(), name: obj.name, desc: obj.desc, price: obj.price, period: obj.period, featured: obj.featured === 'on', features });
            }
            setData('packages', packages);
        } else if (editingType === 'testimonials') {
            if (!obj.name || !obj.text) { alert('Name and testimonial text are required.'); return; }
            let testimonials = getData('testimonials', defaultTestimonials);
            if (editingId) {
                const idx = testimonials.findIndex(t => t.id === editingId);
                if (idx > -1) { testimonials[idx] = { ...testimonials[idx], name: obj.name, role: obj.role, text: obj.text, color: obj.color }; }
            } else {
                testimonials.push({ id: generateId(), name: obj.name, role: obj.role, text: obj.text, color: obj.color || '#2563eb' });
            }
            setData('testimonials', testimonials);
        }
        closeModal();
        renderAll();
    }

    window.editItem = function (type, id) {
        editingType = type;
        editingId = id;
        let items = [];
        if (type === 'services') items = getData('services', defaultServices);
        else if (type === 'packages') items = getData('packages', defaultPackages);
        else if (type === 'testimonials') items = getData('testimonials', defaultTestimonials);
        const item = items.find(i => i.id === id);
        if (!item) return;

        let content = '';
        if (type === 'services') {
            content = `
                <form id="modalForm">
                    <div class="form-group">
                        <label>Icon (FontAwesome class)</label>
                        <input type="text" name="icon" value="${item.icon}" placeholder="fa-chart-line">
                    </div>
                    <div class="form-group">
                        <label>Title</label>
                        <input type="text" name="title" value="${item.title}" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea name="desc" rows="3" required>${item.desc}</textarea>
                    </div>
                </form>
            `;
        } else if (type === 'packages') {
            content = `
                <form id="modalForm">
                    <div class="form-group">
                        <label>Package Name</label>
                        <input type="text" name="name" value="${item.name}" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea name="desc" rows="2">${item.desc || ''}</textarea>
                    </div>
                    <div class="form-group">
                        <label>Price</label>
                        <input type="text" name="price" value="${item.price}" required placeholder="৳15,000">
                    </div>
                    <div class="form-group">
                        <label>Period</label>
                        <input type="text" name="period" value="${item.period}" placeholder="/month">
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="featured" ${item.featured ? 'checked' : ''}>
                            Featured (Most Popular)
                        </label>
                    </div>
                    <div class="form-group">
                        <label>Features (one per line)</label>
                        <textarea name="features" rows="5">${(item.features || []).join('\n')}</textarea>
                    </div>
                </form>
            `;
        } else if (type === 'testimonials') {
            content = `
                <form id="modalForm">
                    <div class="form-group">
                        <label>Client Name</label>
                        <input type="text" name="name" value="${item.name}" required>
                    </div>
                    <div class="form-group">
                        <label>Role / Business</label>
                        <input type="text" name="role" value="${item.role || ''}">
                    </div>
                    <div class="form-group">
                        <label>Testimonial Text</label>
                        <textarea name="text" rows="4" required>${item.text}</textarea>
                    </div>
                    <div class="form-group">
                        <label>Avatar Color</label>
                        <input type="color" name="color" value="${item.color || '#2563eb'}">
                    </div>
                </form>
            `;
        }
        openModal('Edit ' + type.charAt(0).toUpperCase() + type.slice(1), content);
    };

    window.deleteItem = function (type, id) {
        if (!confirm('Are you sure you want to delete this item?')) return;
        let key = type;
        let items = getData(key, key === 'services' ? defaultServices : key === 'packages' ? defaultPackages : defaultTestimonials);
        items = items.filter(i => i.id !== id);
        setData(key, items);
        renderAll();
    };

    window.toggleRead = function (id) {
        let inquiries = getData('inquiries', []);
        const idx = inquiries.findIndex(i => i.id === id);
        if (idx > -1) {
            inquiries[idx].read = !inquiries[idx].read;
            setData('inquiries', inquiries);
            renderAll();
        }
    };

    window.deleteInquiry = function (id) {
        if (!confirm('Delete this inquiry?')) return;
        let inquiries = getData('inquiries', []);
        inquiries = inquiries.filter(i => i.id !== id);
        setData('inquiries', inquiries);
        renderAll();
    };

    function initAddButtons() {
        document.getElementById('addServiceBtn').addEventListener('click', () => {
            editingType = 'services';
            editingId = null;
            openModal('Add Service', `
                <form id="modalForm">
                    <div class="form-group">
                        <label>Icon (FontAwesome class)</label>
                        <input type="text" name="icon" value="fa-chart-line" placeholder="fa-chart-line">
                    </div>
                    <div class="form-group">
                        <label>Title</label>
                        <input type="text" name="title" placeholder="Service Title" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea name="desc" rows="3" placeholder="Service description..." required></textarea>
                    </div>
                </form>
            `);
        });

        document.getElementById('addPackageBtn').addEventListener('click', () => {
            editingType = 'packages';
            editingId = null;
            openModal('Add Package', `
                <form id="modalForm">
                    <div class="form-group">
                        <label>Package Name</label>
                        <input type="text" name="name" placeholder="Package Name" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea name="desc" rows="2" placeholder="Package description..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>Price</label>
                        <input type="text" name="price" placeholder="৳15,000" required>
                    </div>
                    <div class="form-group">
                        <label>Period</label>
                        <input type="text" name="period" placeholder="/month">
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="featured">
                            Featured (Most Popular)
                        </label>
                    </div>
                    <div class="form-group">
                        <label>Features (one per line)</label>
                        <textarea name="features" rows="5" placeholder="Feature 1&#10;Feature 2&#10;Feature 3"></textarea>
                    </div>
                </form>
            `);
        });

        document.getElementById('addTestimonialBtn').addEventListener('click', () => {
            editingType = 'testimonials';
            editingId = null;
            openModal('Add Testimonial', `
                <form id="modalForm">
                    <div class="form-group">
                        <label>Client Name</label>
                        <input type="text" name="name" placeholder="Client Name" required>
                    </div>
                    <div class="form-group">
                        <label>Role / Business</label>
                        <input type="text" name="role" placeholder="CEO, Company Name">
                    </div>
                    <div class="form-group">
                        <label>Testimonial Text</label>
                        <textarea name="text" rows="4" placeholder="Client testimonial..." required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Avatar Color</label>
                        <input type="color" name="color" value="#2563eb">
                    </div>
                </form>
            `);
        });

        document.getElementById('refreshInquiriesBtn').addEventListener('click', renderInquiriesTable);
    }

    function initSettings() {
        document.getElementById('settingsForm').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Settings saved! (In a production app, these would be stored securely.)');
        });

        document.getElementById('resetDataBtn').addEventListener('click', () => {
            if (!confirm('Are you sure? This will reset ALL data to defaults and cannot be undone!')) return;
            if (!confirm('Really? All custom services, packages, testimonials, and inquiries will be lost.')) return;
            localStorage.removeItem('smm_services');
            localStorage.removeItem('smm_packages');
            localStorage.removeItem('smm_testimonials');
            localStorage.removeItem('smm_inquiries');
            renderAll();
            alert('All data has been reset to defaults.');
        });
    }

    function init() {
        if (!requireAuth()) {
            initLogin();
            return;
        }
        initLogin();
        initLogout();
        initSidebar();
        initModal();
        initAddButtons();
        initSettings();
        renderAll();
        updateClock();
        setInterval(updateClock, 10000);
    }

    document.addEventListener('DOMContentLoaded', init);
})();
