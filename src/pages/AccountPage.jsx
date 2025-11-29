import React, { useState, useEffect } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import './AccountPage.css';

function ProfilePage() {
  const [usuario, setUsuario] = useState({
    nome: '',
    email: '',
    nome_escola: '',
    materia: ''
  });
  
  const [senhaData, setSenhaData] = useState({
    senha_atual: '',
    nova_senha: '',
    confirmar_senha: ''
  });
  
  const [editando, setEditando] = useState(false);
  const [editandoSenha, setEditandoSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [errosSenha, setErrosSenha] = useState({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const navigate = useNavigate();
  
  

  // Carregar dados do usuário
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('usuario') || '{}');
    setUsuario({
      nome: userData.nome || '',
      email: userData.email || '',
      nome_escola: userData.nome_escola || '',
      materia: userData.materia || ''
    });
  }, []);

  const handleChange = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    });
  };

  const handleChangeSenha = (e) => {
    setSenhaData({
      ...senhaData,
      [e.target.name]: e.target.value
    });
  };

  const validarSenha = () => {
    const novosErros = {};

    if (!senhaData.senha_atual) {
      novosErros.senha_atual = 'Senha atual é obrigatória';
    }

    if (!senhaData.nova_senha) {
      novosErros.nova_senha = 'Nova senha é obrigatória';
    } else if (senhaData.nova_senha.length < 6) {
      novosErros.nova_senha = 'Senha deve ter pelo menos 6 caracteres';
    }

    if (!senhaData.confirmar_senha) {
      novosErros.confirmar_senha = 'Confirme a nova senha';
    } else if (senhaData.nova_senha !== senhaData.confirmar_senha) {
      novosErros.confirmar_senha = 'As senhas não coincidem';
    }

    setErrosSenha(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCarregando(true);

    try {
      const response = await fetch('http://https://leitor-explorador-backend-1.onrender.com/api/auth/perfil', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(usuario)
      });

      if (response.ok) {
        const data = await response.json();
        
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        
        setMensagem('Perfil atualizado com sucesso! ✅');
        setEditando(false);
        
        setTimeout(() => setMensagem(''), 3000);
      }
    } catch (error) {
      setMensagem('Erro ao atualizar perfil. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  const handleSubmitSenha = async (e) => {
    e.preventDefault();
    
    if (!validarSenha()) {
      setMensagem('Por favor, corrija os erros no formulário de senha.');
      return;
    }

    setCarregando(true);

    try {
      const response = await fetch('http://https://leitor-explorador-backend-1.onrender.com/api/auth/alterar-senha', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          senha_atual: senhaData.senha_atual,
          nova_senha: senhaData.nova_senha
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMensagem('Senha alterada com sucesso! ✅');
        setEditandoSenha(false);
        setSenhaData({ senha_atual: '', nova_senha: '', confirmar_senha: '' });
        setErrosSenha({});
        
        setTimeout(() => setMensagem(''), 3000);
      } else {
        setMensagem(data.error || 'Erro ao alterar senha');
      }
    } catch (error) {
      setMensagem('Erro de conexão. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };
  const handleDeleteAccount = async () => {
    if (!window.confirm('Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita e todos os seus dados serão perdidos.')) {
      return;
    }

    const confirmacao = prompt('Digite "DELETAR" para confirmar a exclusão da conta:');
    if (confirmacao !== 'DELETAR') {
      alert('Confirmação incorreta. Operação cancelada.');
      return;
    }

    setCarregando(true);

    try {
      const response = await fetch('http://https://leitor-explorador-backend-1.onrender.com/api/auth/conta', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        // Limpa dados locais
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        
        alert('Conta excluída com sucesso. Você será redirecionado para a página inicial.');
        navigate('/login');
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Erro ao excluir conta');
      }
    } catch (error) {
      console.error('Erro ao excluir conta:', error);
      alert(error.message || 'Erro ao excluir conta. Tente novamente.');
    } finally {
      setCarregando(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className="home-container">
      <nav className="sidebar-nav">
        <div className="logo-container">
          <header className="profile-header">
            <h1>Minha Conta</h1>
            <p>Gerencie suas informações pessoais e senha</p>
          </header>
        </div>
        
        

        <ul className="nav-links">
          <li><Link to="/home" className="nav-link">🏠 Home</Link></li>
          <li><Link to="/questionario" className="nav-link">📝 Questionário</Link></li>
          <li><Link to="/relatorio" className="nav-link">📊 Relatórios</Link></li>
          <li><Link to="/sugestoes" className="nav-link">💡 Sugestões</Link></li>
        </ul>

        <div className="nav-footer">
          <Link to="/sobre" className="nav-link">ℹ️ Sobre</Link>
          <Link to="/logout" className="nav-link signout">🚪 Sair</Link>
        </div>
      </nav>

      <main className="main-content">
        <div className="profile-container">
          

          {mensagem && (
            <div className={`mensagem ${mensagem.includes('✅') ? 'sucesso' : 'erro'}`}>
              {mensagem}
            </div>
          )}

          <div className="profile-card">
            <div className="profile-avatar-section">
              <div className="avatar-large">
                {usuario.nome ? usuario.nome.charAt(0).toUpperCase() : 'U'}
              </div>
              {!editando && (
                <button 
                  className="btn-editar"
                  onClick={() => setEditando(true)}
                >
                  ✏️ Editar Perfil
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Nome Completo</label>
                  <input
                    type="text"
                    name="nome"
                    value={usuario.nome}
                    onChange={handleChange}
                    disabled={!editando}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={usuario.email}
                    onChange={handleChange}
                    disabled={!editando}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Nome da Escola</label>
                  <input
                    type="text"
                    name="nome_escola"
                    value={usuario.nome_escola}
                    onChange={handleChange}
                    disabled={!editando}
                    placeholder="Digite o nome da sua escola"
                  />
                </div>

                
              </div>

              {editando && (
                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-cancelar"
                    onClick={() => setEditando(false)}
                    disabled={carregando}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn-salvar"
                    disabled={carregando}
                  >
                    {carregando ? 'Salvando...' : 'Salvar Alterações'}
                  </button>
                </div>
              )}
            </form>

            {/* Seção de Alteração de Senha */}
            <div className="senha-section">
              <div className="senha-header">
                <h3>Alterar Senha</h3>
                {!editandoSenha ? (
                  <button 
                    className="btn-editar-senha"
                    onClick={() => setEditandoSenha(true)}
                  >
                    ✏️ Alterar Senha
                  </button>
                ) : (
                  <button 
                    className="btn-cancelar-senha"
                    onClick={() => {
                      setEditandoSenha(false);
                      setSenhaData({ senha_atual: '', nova_senha: '', confirmar_senha: '' });
                      setErrosSenha({});
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>

              {editandoSenha && (
                <form onSubmit={handleSubmitSenha} className="senha-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Senha Atual</label>
                      <input
                        type="password"
                        name="senha_atual"
                        value={senhaData.senha_atual}
                        onChange={handleChangeSenha}
                        placeholder="Digite sua senha atual"
                      />
                      {errosSenha.senha_atual && (
                        <span className="erro-campo">{errosSenha.senha_atual}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Nova Senha</label>
                      <input
                        type="password"
                        name="nova_senha"
                        value={senhaData.nova_senha}
                        onChange={handleChangeSenha}
                        placeholder="Digite a nova senha"
                      />
                      {errosSenha.nova_senha && (
                        <span className="erro-campo">{errosSenha.nova_senha}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Confirmar Nova Senha</label>
                      <input
                        type="password"
                        name="confirmar_senha"
                        value={senhaData.confirmar_senha}
                        onChange={handleChangeSenha}
                        placeholder="Confirme a nova senha"
                      />
                      {errosSenha.confirmar_senha && (
                        <span className="erro-campo">{errosSenha.confirmar_senha}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-actions">
                    <button
                      type="submit"
                      className="btn-salvar"
                      disabled={carregando}
                    >
                      {carregando ? 'Alterando...' : 'Alterar Senha'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          <div className="danger-zone">
            
            <h3>⛔ Zona de Perigo</h3>
                <p>Esta ação não pode ser desfeita.</p>
                {!showDeleteConfirm ? (
                <button
                    className="btn-delete-account"
                    onClick={() => setShowDeleteConfirm(true)}
                    disabled={carregando}
                >
                    🗑️ Excluir Minha Conta
                </button>
                ) : (
                <div className="delete-confirmation">
                    <p>Tem certeza absoluta? </p>
                    
                    <div className="confirmation-actions">
                    <button
                        className="btn-cancel-delete"
                        onClick={() => setShowDeleteConfirm(false)}
                        disabled={carregando}
                    >
                      Cancelar
                    </button>
                    <p>Todos os seus dados serão permanentemente excluídos.</p>
                    <button
                        className="btn-confirm-delete"
                        onClick={handleDeleteAccount}
                        disabled={carregando}
                    >
                        {carregando ? 'Excluindo...' : 'Confirmar Exclusão'}
                    </button>
                    </div>
                </div>
                )}
            </div>      
        
        
        
        
        
        
        
        
        </div>
      </main>
    </div>
  );
}

export default ProfilePage;