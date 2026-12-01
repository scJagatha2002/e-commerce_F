import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { api } from '../../ApiConfig';
import RequireAdmin from './RequireAdmin';

jest.mock('../../ApiConfig', () => ({
    api: { get: jest.fn() },
}));

const renderAdminRoute = () => render(
    <MemoryRouter initialEntries={['/admin']}>
        <Routes>
            <Route
                path="/admin"
                element={<RequireAdmin><div>Admin dashboard</div></RequireAdmin>}
            />
            <Route path="/" element={<div>Home page</div>} />
            <Route path="/login" element={<div>Login page</div>} />
        </Routes>
    </MemoryRouter>
);

describe('RequireAdmin', () => {
    beforeEach(() => {
        localStorage.clear();
        api.get.mockReset();
    });

    it('redirects an authenticated non-admin to the home page', async () => {
        localStorage.setItem('jwt', 'user-token');
        api.get.mockResolvedValue({ data: { role: 'User' } });

        renderAdminRoute();

        expect(await screen.findByText('Home page')).toBeInTheDocument();
        expect(screen.queryByText('Admin dashboard')).not.toBeInTheDocument();
    });

    it('renders the admin page for an administrator', async () => {
        localStorage.setItem('jwt', 'admin-token');
        api.get.mockResolvedValue({ data: { role: 'Admin' } });

        renderAdminRoute();

        expect(await screen.findByText('Admin dashboard')).toBeInTheDocument();
    });

    it('redirects unauthenticated visitors to login without making a request', async () => {
        renderAdminRoute();

        expect(await screen.findByText('Login page')).toBeInTheDocument();
        await waitFor(() => expect(api.get).not.toHaveBeenCalled());
    });
});
