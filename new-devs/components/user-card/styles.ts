import styled from "styled-components";
import { theme } from "../../../../infrastructure/theme";

export const UserCardComponent = styled.div<{ $finished?: boolean }>`
  background: #1f1f2b;
  border-radius: ${theme.borderRadius.lg};
  border: 1px solid #393649;
  opacity: ${({ $finished }) => ($finished ? 1 : 0.6)};

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    background-color: rgba(255, 255, 255, 0.2);
    border-bottom: 1px solid #393649;
    border-radius: ${theme.borderRadius.lg} ${theme.borderRadius.lg} 0 0;

    h3 {
      font-size: ${theme.fontSizes.xl};
    }

    .actions {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xl};
    }

    .status {
      background: #e63946;
      border: none;
      padding: 0.4rem 1rem;
      border-radius: ${theme.borderRadius.md};
      font-size: ${theme.fontSizes.xs};
    }

    a {
      display: flex;
      align-items: center;
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      background-color: #ffffff;
      color: #2c2a38;
      border-radius: 0 ${theme.borderRadius.lg} 0 ${theme.borderRadius.lg};
      text-decoration: none;
    }
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    padding: ${theme.spacing.md} ${theme.spacing.lg};

    div {
      border-left: 1px solid #393649;
      padding-left: ${theme.spacing.md};

      &:first-child {
        border-left: none;
        padding-left: 0;
      }

      span {
        font-size: ${theme.fontSizes.xs};
        color: #757488;
        text-transform: uppercase;
      }

      p {
        font-size: ${theme.fontSizes.md};
        font-weight: 600;
      }
    }
  }

  .social-icons {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: ${theme.spacing.md};
    justify-content: center;

    @media (max-width: ${theme.breakpoints.md}) {
      grid-column: span 2;
      justify-content: center;
      padding-top: ${theme.spacing.sm};
      border-top: 1px solid #393649;
    }

    a {
      color: #fff;
      text-decoration: none;
      display: flex;
      align-items: center;
      font-size: ${theme.fontSizes.sm};
      cursor: pointer;
      transition: color 0.2s;

      &:hover {
        color: #e63946;
      }
    }
  }
`;
