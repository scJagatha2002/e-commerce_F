import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from '../../ApiConfig';

const RequireAdmin = ({ children }) => {
    const [access, setAccess] = useState('checking');
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        let active = true;
        const jwt = localStorage.getItem('jwt');

        if (!jwt) {
            setAccess('unauthenticated');
            return () => {
                active = false;
            };
        }

        api.get('/api/users/profile', {
            headers: { Authorization: `Bearer ${jwt}` },
        })
            .then(({ data }) => {
                if (!active) return;
                const role = typeof data?.role === 'string' ? data.role.trim().toLowerCase() : '';
                setAccess(role === 'admin' ? 'allowed' : 'forbidden');
            })
            .catch((error) => {
                if (!active) return;
                if (error.response?.status === 401) {
                    setAccess('unauthenticated');
                } else if (error.response?.status === 403) {
                    setAccess('forbidden');
                } else {
                    setAccess('error');
                }
            });

        return () => {
            active = false;
        };
    }, [retry]);

    if (access === 'checking') {
        return <div role="status" className="p-6">Verifying administrator access...</div>;
    }
    if (access === 'unauthenticated') {
        return <Navigate to="/login" replace />;
    }
    if (access === 'forbidden') {
        return <Navigate to="/" replace />;
    }
    if (access === 'error') {
        return (
            <div className="p-6 text-center">
                <p>Unable to verify your administrator access. Check that the backend is running.</p>
                <button type="button" onClick={() => { setAccess('checking'); setRetry((value) => value + 1); }}>
                    Retry
                </button>
            </div>
        );
    }

    return children;
};

export default RequireAdmin;
