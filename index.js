 document.addEventListener('DOMContentLoaded', () => {
            const appContainer = document.getElementById('app-container');
            const loginView = document.getElementById('login-view');
            const appView = document.getElementById('app-view');
            const posView = document.getElementById('pos-view');
            
            // 1. Load Templates
            loginView.innerHTML = document.getElementById('login-template').innerHTML;
            appView.innerHTML = document.getElementById('app-template').innerHTML;
            posView.innerHTML = document.getElementById('pos-template').innerHTML;

            // 2. Initialize Lucide Icons (to render SVGs)
            lucide.createIcons();

            // 3. Setup Login listener
            const loginButton = document.getElementById('login-button');
            if (loginButton) {
                loginButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    // Mock login success
                    switchView('app-view');
                    // Ensure the dashboard content is shown first within the app-view
                    showView('dashboard-content'); 
                });
            }

            // Start on the login page
            switchView('login-view');
        });

        function switchView(viewId) {
            // Hide all main views
            document.querySelectorAll('.view').forEach(view => {
                view.classList.add('hidden');
                // Remove flex layout from hidden views
                view.classList.remove('flex', 'flex-grow');
            });

            // Show the requested view
            const activeView = document.getElementById(viewId);
            if (activeView) {
                activeView.classList.remove('hidden');
                // Add flex layout back to the app view or pos view
                if (viewId === 'app-view' || viewId === 'pos-view') {
                    activeView.classList.add('flex', 'flex-grow');
                }
            }
            // Close sidebar on mobile after switching view
            document.getElementById('sidebar')?.classList.add('-translate-x-full');
            document.getElementById('sidebar-overlay')?.classList.add('hidden');
            
            // Re-render icons for the new view
            lucide.createIcons();
        }

        function showView(contentId) {
            // Switch content within the app-view/main area (for sidebar links)
            document.querySelectorAll('.page-content').forEach(content => {
                content.classList.add('hidden');
            });

            const activeContent = document.getElementById(contentId);
            if (activeContent) {
                activeContent.classList.remove('hidden');
            }

            // Update active state in sidebar
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.remove('active', 'bg-red-600', 'text-white');
                item.classList.add('text-gray-700', 'hover:bg-red-50', 'hover:text-red-600');
            });
            const activeLink = document.querySelector(`.menu-item[onclick*="${contentId}"]`);
            if (activeLink) {
                activeLink.classList.remove('text-gray-700', 'hover:bg-red-50', 'hover:text-red-600');
                activeLink.classList.add('active', 'bg-red-600', 'text-white');
            }
            
            // Close sidebar on mobile after selection
            toggleSidebar(true);
        }

        function toggleSidebar(forceClose = false) {
            const sidebar = document.getElementById('sidebar');
            if (!sidebar) return;

            if (forceClose || !sidebar.classList.contains('-translate-x-full')) {
                // Close sidebar
                sidebar.classList.add('-translate-x-full');
            } else {
                // Open sidebar
                sidebar.classList.remove('-translate-x-full');
            }
        }