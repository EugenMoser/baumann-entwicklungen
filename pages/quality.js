import Link from "next/link";
import styled from "styled-components";

import PageHead from "../components/PageHead";

function Quality() {
  return (
    <>
      <PageHead
        title="Qualitäts- und Umweltpolitik nach ISO 9001 und ISO 14001"
        description="Qualitäts- und Umweltpolitik der Tilo Baumann Spritzgussteile e.K. mit Zertifikaten nach ISO 9001 und ISO 14001 zum Download."
        path="/quality"
      />
      <StyledH1>Qualitäts- und Umweltpolitik</StyledH1>
      <p>
        Qualität und Umweltschutz sind für uns mehr als Normanforderungen,
        sie sind Teil unserer täglichen Verantwortung. Mit unserem
        integrierten Managementsystem nach ISO 9001 und ISO 14001 stellen
        wir sicher, dass unsere Prozesse zuverlässig, effizient und
        nachhaltig gestaltet sind. Wir arbeiten kundenorientiert, erfüllen
        konsequent alle gesetzlichen Vorgaben und setzen auf vorbeugende
        Qualitätssicherung statt Fehlerkorrektur. Gleichzeitig gehen wir
        verantwortungsvoll mit Energie und Rohstoffen um und verbessern
        unsere Abläufe kontinuierlich. So schaffen wir Vertrauen, sichern
        langfristige Partnerschaften und übernehmen Verantwortung für
        Umwelt und Zukunft.
      </p>
      <StyledCertificateWrapper>
        <StyledSingleCertificateWrapper>
          <StyledH2>Zertifikat ISO 9001</StyledH2>
          <StyledCertificateLink>
            <StyledImage
              src="/certificates/iso-9001-vorschau.png"
              alt="Zertifikat ISO 9001 der Tilo Baumann Spritzgussteile e.K."
              width={100}
              height={100}
            />
            <StyledLinkWrapper>
              <Link
                href="/certificates/Tilo Baumann ISO 9001 DE neu.pdf"
                target="_blank"
              >
                Download: Zertifikat ISO 9001, deutsche Version
              </Link>
              <Link
                href="/certificates/Tilo Baumann ISO 9001 EN.pdf"
                target="_blank"
              >
                Download: Zertifikat ISO 9001, englische Version
              </Link>
            </StyledLinkWrapper>
          </StyledCertificateLink>
        </StyledSingleCertificateWrapper>
        <StyledSingleCertificateWrapper>
          <StyledH2>Zertifikat ISO 14001</StyledH2>
          <StyledCertificateLink>
            <StyledImage
              src="/certificates/iso-14001-vorschau.png"
              alt="Zertifikat ISO 14001 der Tilo Baumann Spritzgussteile e.K."
              width={100}
              height={100}
              loading="lazy"
            />
            <StyledLinkWrapper>
              <Link
                href="/certificates/Tilo Baumann ISO 14001 DE neu.pdf"
                target="_blank"
              >
                Download: Zertifikat ISO 14001, deutsche Version
              </Link>
              <Link
                href="/certificates/Tilo Baumann ISO 14001 EN.pdf"
                target="_blank"
              >
                Download: Zertifikat ISO 14001, englische Version
              </Link>
            </StyledLinkWrapper>
          </StyledCertificateLink>
        </StyledSingleCertificateWrapper>
      </StyledCertificateWrapper>
    </>
  );
}
export default Quality;

const StyledH1 = styled.h1`
  text-align: center;
  font-size: 2rem;
  margin: 1rem 0;
`;

const StyledH2 = styled.h2`
  font-size: 1.5rem;
  margin-top: 1rem;
`;

const StyledImage = styled.img`
  display: block;
  margin: 2rem auto;
  max-width: 100px;
  height: auto;
`;

const StyledCertificateWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 8rem;
  margin-top: 2rem;
  @media (max-width: 1200px) {
    flex-direction: column;
    gap: 4rem;
    align-items: center;
  }
`;

const StyledSingleCertificateWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
`;

const StyledCertificateLink = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 4rem;

  a {
    color: var(--font-color);
    text-decoration: none;
    font-size: 1rem;
    &:hover,
    &:focus {
      text-decoration: underline;
    }
  }
`;

const StyledLinkWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
`;
