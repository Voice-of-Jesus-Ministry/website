export function MinistryTaxStatus({ donorPage = false }: { donorPage?: boolean }) {
  // Set only after verifying the ministry's IRS determination or TEOS record.
  const verified = process.env.MINISTRY_IRS_501C3_VERIFIED === "true";
  return (
    <>
      {verified ? (
        <p>Voice of Jesus Ministry Inc. is recognized by the IRS as tax-exempt under Section 501(c)(3).</p>
      ) : (
        <p>For current federal tax-exemption documentation, please contact the ministry.</p>
      )}
      {donorPage && (
        <>
          <p>
            {verified
              ? "Gifts may be deductible to the extent allowed by law."
              : "We are not currently representing contributions as tax-deductible."}{" "}
            Any goods or services you receive in return may affect deductibility.
          </p>
          <p>
            <a className="text-link" href="mailto:contact@voiceofjesusministry.net?subject=Donation%20acknowledgment">
              Request a donation acknowledgment
            </a>
          </p>
        </>
      )}
    </>
  );
}
