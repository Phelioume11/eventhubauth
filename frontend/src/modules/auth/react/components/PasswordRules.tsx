type Props = {
  rules: { id: string; label: string; valid: boolean }[];
};

export const PasswordRules = ({ rules }: Props) => (
  <div className="password-rules">
    <p>Votre mot de passe doit être composé de :</p>
    <ul>
      {rules.map((rule) => (
        <li key={rule.id} data-testid={`rule-${rule.id}`} className={rule.valid ? "valid" : "invalid"}>
          {rule.valid ? "✔" : "✘"} {rule.label}
        </li>
      ))}
    </ul>
  </div>
);
