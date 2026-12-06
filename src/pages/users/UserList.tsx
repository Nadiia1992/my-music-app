
import React, { useState } from 'react';
import { useUsers, useDeleteUser } from '../../hooks/useUsers';
import type { ViewState } from '../../types/models';
import { SearchPlugin } from '../../components/SearchPlugin';

interface UsersListProps {
    onNavigate: (view: ViewState) => void;
}



export const UsersList: React.FC<UsersListProps> = ({ onNavigate }) => {
    const { data: users, isLoading, isError, error } = useUsers();
    const deleteUserMutation = useDeleteUser();

   const [search, setSearch] = useState('');

    const handleDelete = (id: number) => {
        if (!window.confirm('Ви впевнені, що хочете видалити цього користувача?')) {
            return;
        }

        deleteUserMutation.mutate(id, {
            onError: () => alert('Помилка при видаленні користувача'),
        });
    };

    if (isLoading) return <p>Завантаження...</p>;

    if (isError) {
        return <p className="error-text">Помилка: {error.message}</p>;
    }

   const filteredUsers = users?.filter((user) =>
        `${user.firstName} ${user.lastName} ${user.login} ${user.email}`
            .toLowerCase()
            .includes(search)
    );

    return (
        <div>
            <h2>Список користувачів</h2>
            <SearchPlugin onFilter={setSearch} />


            <table>
                <thead>
                    <tr>
                        <th>Ім'я</th>
                        <th>Прізвище</th>
                        <th>Логін</th>
                        <th>Email</th>
                        <th>Дії</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredUsers?.map((user) => (
                        <tr key={user.id}>
                            <td>{user.firstName}</td>
                            <td>{user.lastName}</td>
                            <td>{user.login}</td>
                            <td>{user.email}</td>

                            <td className="action-buttons">
                                <button
                                    type="button"
                                    className="btn-danger"
                                    disabled={deleteUserMutation.isPending}
                                    onClick={() => handleDelete(user.id)}
                                >
                                    Видалити
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
