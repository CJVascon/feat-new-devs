import { useNavigate } from "react-router-dom";
import { useNewDevs } from "./context";

import * as S from "./styles.module";
import Header from "./components/header";
import UserCard from "./components/user-card";

const NewDevsPage = () => {
  const { devs, loading, searchTerm, setSearchTerm, totalCount } = useNewDevs();

  const navigate = useNavigate();

  if (loading) {
    return (
      <S.PageContainer>
        <Header />
        <div style={{ textAlign: "center", marginTop: "4rem" }}>
          Carregando...
        </div>
      </S.PageContainer>
    );
  }

  return (
    <S.PageContainer>
      <Header />

      <S.TitleSectionComponent>
        <div className="back" onClick={() => navigate(-1)}>
          ←
        </div>

        <div className="title">Novos Devs</div>

        <button className="confirmed" onClick={() => navigate(-1)}>
          Confirmar
        </button>
      </S.TitleSectionComponent>

      <S.RecommendationSectionComponent>
        <div className="search-container">
          <span className="total-count">total: {totalCount}</span>

          <S.SearchInputComponent>
            <input
              placeholder="Pesquisar por nome"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </S.SearchInputComponent>
        </div>

        <S.ListUserComponent>
          {devs.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </S.ListUserComponent>
      </S.RecommendationSectionComponent>
    </S.PageContainer>
  );
};

export default NewDevsPage;
