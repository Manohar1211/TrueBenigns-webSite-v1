import useDynamicData from "../hooks/useDynamicData";
import data from "../data/notfound.json";
import { PageHero, Section, Action } from "../components/shared/shared";
export default function NotFound() {
  const { home } = useDynamicData();

  return (
    <>
      <PageHero data={data} />
      <Section>
        <div className="tb-actions">
          <Action to="/">{home.actions.home}</Action>
          <Action secondary to="/services">
            {home.actions.services}
          </Action>
        </div>
      </Section>
    </>
  );
}
