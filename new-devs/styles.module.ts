import styled from "styled-components";
import backgroundImage from "./assets/background.png";
import { theme } from "../../infrastructure/theme/index";

export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  font-family: ${theme.fonts.primary};
  width: 100%;
  min-height: 100vh;
  background-color: #000;
  background-image: url(${backgroundImage});
  background-attachment: fixed;
  background-size: 100% 100%;
  color: #fff;
  padding: 0 0 ${theme.spacing.xl};
`;

export const TitleSectionComponent = styled.section`
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  padding: ${theme.spacing.lg} 15rem;
  font-weight: bold;

  @media (max-width: ${theme.breakpoints.xl}) {
    padding: ${theme.spacing.lg} 5rem;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg} ${theme.spacing.md};
    flex-direction: row;
    justify-content: space-around;
  }

  .back {
    cursor: pointer;
    background-color: #e63946;
    width: 8rem;
    height: 3.5rem;
    border-radius: ${theme.borderRadius.md};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
  }

  .title {
    flex-grow: 1;
    font-size: ${theme.fontSizes["4xl"]};
    color: #fff;
    text-align: center;
    text-transform: uppercase;
  }

  .confirmed {
    background-color: transparent;
    font-size: ${theme.fontSizes.md};
    color: white;
    border: none;
    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }
`;

export const RecommendationSectionComponent = styled.section`
  margin-top: ${theme.spacing.lg};
  padding-top: ${theme.spacing.lg};
  text-align: center;
  position: relative;

  .search-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${theme.spacing.md};
    padding: 0 15rem;
    margin-bottom: ${theme.spacing.xl};

    @media (max-width: ${theme.breakpoints.xl}) {
      padding: 0 5rem;
    }

    @media (max-width: ${theme.breakpoints.md}) {
      padding: 0 ${theme.spacing.md};
      flex-direction: column;
    }
  }

  .total-count {
    color: #757488;
    font-size: ${theme.fontSizes.sm};
  }
`;

export const SearchInputComponent = styled.div`
  flex: 1;
  max-width: 600px;

  input {
    width: 100%;
    padding: 0.875rem;
    font-size: ${theme.fontSizes.md};
    background: #fff;
    border: 1px solid #393649;
    border-radius: ${theme.borderRadius.md};
    color: #2c2a38;
    outline: none;

    &:focus {
      border-color: #e63946;
    }
  }
`;

export const ListUserComponent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  padding: 0 15rem;

  @media (max-width: ${theme.breakpoints.xl}) {
    padding: 0 5rem;
  }
  @media (max-width: ${theme.breakpoints.md}) {
    padding: 0 ${theme.spacing.md};
  }
`;
