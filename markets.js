const marketsData = {
  "singapore": {
    "name": "Singapore",
    "isoCode": "SG",
    "fccRating": "Satisfactory (High Compliance)",
    "overview": "Singapore remains a leading global financial centre in 2025. While possessing robust legislative and enforcement frameworks, its exposure to transnational money laundering remains elevated due to the large volume of wealth management, trade finance, and digital asset activity.",
    "sections": {
      "ml": {
        "title": "Money Laundering (ML)",
        "content": "In 2025, money laundering risks remain concentrated in the wealth management, private banking, and corporate services sectors. Trust structures and shell companies continue to be exploited for layering illicit funds. The Monetary Authority of Singapore (MAS) has reinforced requirements for Customer Due Diligence (CDD) and transaction monitoring, focusing heavily on identifying ultimate beneficial owners (UBOs) in complex corporate structures. Trade-Based Money Laundering (TBML) via invoice manipulation in regional shipping channels also remains a primary concern."
      },
      "tf": {
        "title": "Terrorist Financing (TF)",
        "content": "Terrorist financing risks in Singapore are assessed as medium-low, primarily managed through strict domestic control of financial transactions and charity registration. Online radicalization leading to self-funded terrorism remains the main threat. Public information indicates MAS has tightened its reporting regulations for non-profit organizations (NPOs) and cross-border cash movement to prevent diversion of funds to overseas conflict zones."
      },
      "fraud": {
        "title": "Fraud Risk & Control",
        "content": "Digital banking fraud, phishing campaigns, and malware-enabled bank account takeovers have spiked significantly. In response, MAS and local banks have implemented 'kill switches' for retail accounts and mandatory delay periods for high-risk online transactions. Cross-border scam syndicates routing funds via multiple digital banking accounts ('mule accounts') represent the primary laundering channel for fraud proceeds."
      },
      "sanctions": {
        "title": "Sanctions & Proliferation Financing",
        "content": "As a major transshipment hub, Singapore is highly exposed to sanctions evasion risks, specifically regarding dual-use technology diversion. Public regulatory updates indicate increased focus on marine shipping documentation, vessel flag verification, and trade finance screening. Banks are expected to perform deep cargo manifest validation to ensure goods are not routed to sanctioned entities in Northern Asia or Eastern Europe."
      },
      "abc": {
        "title": "Anti-Bribery & Corruption (AB&C)",
        "content": "Singapore consistently ranks as one of the least corrupt countries globally, governed by the Prevention of Corruption Act (PCA). However, cross-border corruption exposure exists in out-of-jurisdiction transactions facilitated by Singapore-based intermediaries. FCR teams must monitor relationships with Politically Exposed Persons (PEPs) from neighboring developing economies, ensuring wealth sources are fully verified."
      },
      "tax": {
        "title": "Tax Evasion",
        "content": "Singapore complies with international tax transparency standards, including the Common Reporting Standard (CRS) and FATCA. Tax evasion risks center around foreign high-net-worth individuals attempting to shield wealth through complex offshore entities or trust vehicles. CDD files must document tax residency status rigorously to mitigate exposure to foreign tax crimes."
      },
      "dac": {
        "title": "Digital Assets & Cryptocurrencies (DAC) Exposure",
        "content": "Singapore's DAC exposure is highly regulated under the Payment Services Act (PSA). The country faces significant risk from unlicensed OTC crypto desks and decentralized finance (DeFi) exploits. MAS has prohibited crypto service providers from marketing to the public and mandated that virtual asset service providers (VASPs) implement the FATF 'Travel Rule'. High-risk typologies in 2025 include mixing services, peer-to-peer (P2P) crypto transfers, and laundering via non-fungible tokens (NFTs) to bypass traditional banking gatekeepers."
      }
    }
  },
  "hongkong": {
    "name": "Hong Kong SAR",
    "isoCode": "HK",
    "fccRating": "Satisfactory (High Compliance)",
    "overview": "Hong Kong serves as the primary financial gateway to mainland China. In 2025, its financial crime risk is characterized by high-speed cross-border transactions, extensive corporate shell networks, and rapid integration of virtual asset platforms under a new regulatory regime.",
    "sections": {
      "ml": {
        "title": "Money Laundering (ML)",
        "content": "Money laundering typologies in Hong Kong are dominated by complex multi-tier shell company networks and nominee accounts. Underground banking channels ('fei qian') remain active for moving capital out of mainland China. The Hong Kong Monetary Authority (HKMA) has directed banks to leverage advanced network analytics to trace retail bank accounts linked to corporate syndicates. Trade-Based Money Laundering (TBML) remains a major vulnerability, particularly concerning electronics and precious metal shipments routing through the free port."
      },
      "tf": {
        "title": "Terrorist Financing (TF)",
        "content": "Terrorist financing risks are low, but the Joint Financial Intelligence Unit (JFIU) maintains high vigilance over NPOs and crowdfunding campaigns. Regulatory standards require strict monitoring of transactions to high-risk jurisdictions, with special attention to trade finance routes passing through the Middle East and South Asia."
      },
      "fraud": {
        "title": "Fraud Risk & Control",
        "content": "Mule account networks are the primary channel for laundering fraud proceeds in Hong Kong. Phishing, investment scams, and impersonation fraud targeting corporate executives have risen. HKMA has pushed banks to share real-time fraud warning data under the 'Fraud Track' initiative, enabling banks to freeze suspected accounts before funds are siphoned to overseas destinations."
      },
      "sanctions": {
        "title": "Sanctions & Proliferation Financing",
        "content": "Hong Kong faces heightened international sanctions exposure in 2025. Given its role in global trade, foreign regulators have heavily scrutinized Hong Kong-registered trading companies for allegedly facilitating the transshipment of restricted microelectronics. Compliance standards demand strict dual-use goods classification and end-user verification for all trade settlement transactions."
      },
      "abc": {
        "title": "Anti-Bribery & Corruption (AB&C)",
        "content": "The Independent Commission Against Corruption (ICAC) vigorously enforces AB&C laws. FCR exposure is largely tied to mainland Chinese PEPs and cross-border commercial bribery. Controls require thorough source-of-wealth (SoW) validation for mainland-linked private wealth flows entering Hong Kong's banking system."
      },
      "tax": {
        "title": "Tax Evasion",
        "content": "Hong Kong adheres to CRS requirements. Tax risks focus on transfer pricing manipulation between Hong Kong subsidiaries and global parent entities, alongside the use of offshore shell companies to hide passive income. Audit procedures demand verification of commercial substance for tax-exempt offshore claims."
      },
      "dac": {
        "title": "Digital Assets & Cryptocurrencies (DAC) Exposure",
        "content": "Hong Kong has established a licensing regime for virtual asset trading platforms (VATPs) under the Securities and Futures Commission (SFC) in 2024-2025. This has driven high DAC exposure. However, compliance challenges persist with retail investor onboarding and the monitoring of decentralized stablecoin flows. Major typologies include the use of USDT (Tether) for illicit cross-border capital flight, OTC crypto shop fraud, and rapid mixing techniques targeting regional platforms."
      }
    }
  },
  "india": {
    "name": "India",
    "isoCode": "IN",
    "fccRating": "Needs Improvement (Moderate Compliance)",
    "overview": "India's rapidly digitizing economy and large informal cash sectors create a complex financial crime landscape. The country has significantly tightened its Prevention of Money Laundering Act (PMLA) following its 2024 FATF mutual evaluation.",
    "sections": {
      "ml": {
        "title": "Money Laundering (ML)",
        "content": "Money laundering in India is heavily linked to the informal economy and the 'hawala' network, which bypasses the formal banking sector. Real estate remains a major sector for absorbing illicit cash. The Enforcement Directorate (ED) has stepped up actions against corporate networks using dummy directors and cascading subsidiaries. In the banking sector, trade-based money laundering (TBML) through over-invoicing of imported software and services is a key typology."
      },
      "tf": {
        "title": "Terrorist Financing (TF)",
        "content": "Terrorist financing remains a high-priority risk. Illicit funding routes often involve cross-border cash smuggling, state-sponsored actor channels, and abuse of non-profit organizations (NPOs). The Reserve Bank of India (RBI) mandates continuous screening against UN and national sanctions lists, with enhanced monitoring of border-state accounts."
      },
      "fraud": {
        "title": "Fraud Risk & Control",
        "content": "Cyber-fraud, bank lending scams (non-performing asset manipulation), and mobile banking credential harvesting are rampant in 2025. Corporate loan frauds where funds are siphoned through shell suppliers ('round-tripping') remain a critical systemic concern, prompting the RBI to mandate Early Warning Signals (EWS) for large accounts."
      },
      "sanctions": {
        "title": "Sanctions & Proliferation Financing",
        "content": "India maintains complex geopolitical trade relations, leading to indirect exposure to international sanctions, particularly concerning crude oil imports and military equipment components. Banks must screen trade routes and shipping insurance entities to prevent processing transactions that violate international secondary sanctions."
      },
      "abc": {
        "title": "Anti-Bribery & Corruption (AB&C)",
        "content": "Corruption in public procurement and government licensing remains an active risk. Under the Prevention of Corruption Act, domestic bribery is heavily penalized. In banking, FCR programs must flag politically connected commercial entities, especially in infrastructure, mining, and state contracts."
      },
      "tax": {
        "title": "Tax Evasion",
        "content": "Tax evasion through cash transactions and false invoicing remains widespread. The government has aggressively pushed the Goods and Services Tax (GST) e-invoicing framework to close tax loopholes. High-risk areas include transfer pricing misalignments and routing profits through low-tax treaty jurisdictions."
      },
      "dac": {
        "title": "Digital Assets & Cryptocurrencies (DAC) Exposure",
        "content": "India's regulatory stance on digital assets remains highly restrictive, imposing high taxes on virtual digital assets (VDAs) and demanding mandatory registration of all local exchanges with the Financial Intelligence Unit (FIU-IND). DAC exposure is characterized by high levels of peer-to-peer (P2P) arbitrage, unauthorized foreign exchange routing via international crypto platforms, and integration of cyber-fraud payouts into regional stablecoin networks."
      }
    }
  },
  "uae": {
    "name": "United Arab Emirates",
    "isoCode": "AE",
    "fccRating": "Satisfactory (Improving Compliance)",
    "overview": "Following its removal from the FATF Grey List in 2024, the UAE has continued to enhance its compliance systems. However, its position as a global trade and gold hub keeps its risk exposure high for sanctions evasion, real estate investment, and cash-for-precious-metals laundering.",
    "sections": {
      "ml": {
        "title": "Money Laundering (ML)",
        "content": "Money laundering vulnerabilities are highly concentrated in the high-value real estate sector and the precious metals/stones trade (gold loop laundering). Cash-based real estate acquisitions and trade transactions are subject to strict reporting mandates (e.g., Real Estate Activity Reports). Intermediaries, including lawyers and corporate service providers, are under increased regulatory pressure to report suspicious transactions (STRs)."
      },
      "tf": {
        "title": "Terrorist Financing (TF)",
        "content": "As a regional financial gateway, the UAE maintains strict surveillance on cash couriers and informal exchange networks (hawaladars). The Executive Office for AML/CFT coordinates national risk assessments, imposing severe penalties on unlicensed money transmitters suspected of moving regional conflict funds."
      },
      "fraud": {
        "title": "Fraud Risk & Control",
        "content": "The rapid growth of the UAE's digital economy has led to increases in cyber-enabled fraud, identity theft, and corporate email compromise. Banks have implemented AI-driven fraud detection engines, with the Central Bank of UAE enforcing standardized incident response mechanisms for digital channels."
      },
      "sanctions": {
        "title": "Sanctions & Proliferation Financing",
        "content": "The UAE represents a critical hub for sanctions compliance monitoring in 2025. Due to its neutral geopolitical stance, international regulators closely monitor the presence of foreign companies utilizing the UAE's free zones to bypass export controls. Compliance screening requires meticulous verification of shipper entities, logistics manifests, and end-destination usage."
      },
      "abc": {
        "title": "Anti-Bribery & Corruption (AB&C)",
        "content": "The UAE has robust anti-bribery laws, but foreign bribery risks exist due to the volume of multinational corporations and sovereign wealth fund transactions. Corporate onboarding must verify the integrity of local sponsors, joint venture partners, and commercial agents in compliance with international AB&C standards."
      },
      "tax": {
        "title": "Tax Evasion",
        "content": "With the introduction of a 9% federal corporate tax and implementation of Economic Substance Regulations (ESR), the UAE is shedding its historical tax-haven status. Tax compliance programs must monitor artificial transfer pricing arrangements and ensure foreign entities have genuine economic substance in the Emirates."
      },
      "dac": {
        "title": "Digital Assets & Cryptocurrencies (DAC) Exposure",
        "content": "The UAE has established a dedicated crypto regulator—the Virtual Assets Regulatory Authority (VARA) in Dubai—positioning the country as a major DAC hub. High exposure to digital assets creates challenges in separating legitimate institutional projects from illicit capital flows. Predominant typologies in 2025 include buying real estate using stablecoins via third-party proxy wallets, cash-to-crypto OTC transactions in free zones, and foreign sanctions evasion networks leveraging regional stablecoin liquidity pools."
      }
    }
  },
  "philippines": {
    "name": "Philippines",
    "isoCode": "PH",
    "fccRating": "Needs Improvement (Grey Listed)",
    "overview": "The Philippines continues to navigate compliance gaps and remains on the FATF Grey List in 2025. Strategic deficiencies exist in casino junket monitoring, non-financial businesses and professions (DNFBPs), and cross-border cash tracking.",
    "sections": {
      "ml": {
        "title": "Money Laundering (ML)",
        "content": "Money laundering risks are heavily tied to the massive casino industry (specifically online offshore gaming operators, or POGOs) and the cash-heavy economy. While casinos are now covered under the AML Act, junket operations remain opaque. Siphoning of illicit funds via small offshore banks and non-bank money service businesses (MSBs) is a common laundering route."
      },
      "tf": {
        "title": "Terrorist Financing (TF)",
        "content": "The country faces active terrorist financing risks linked to localized insurgent groups in the southern islands. Funds are frequently raised through extortion, drug trade, and small-scale cash transfers. FCR programs in local banks enforce strict geo-fencing and monitoring of accounts operating in high-risk conflict zones."
      },
      "fraud": {
        "title": "Fraud Risk & Control",
        "content": "The country is a major node for global call-center scam syndicates and cyber-fraud operations. Large volumes of illicit proceeds are funneled through mobile wallets (e.g., GCash, Maya). The government has implemented mandatory SIM card registration to combat digital fraud, though mule networks remain highly organized."
      },
      "sanctions": {
        "title": "Sanctions & Proliferation Financing",
        "content": "Sanctions exposure centers around shipping routes and regulatory screening of maritime flag registries. The Anti-Money Laundering Council (AMLC) has strengthened rules regarding proliferation financing, expecting local institutions to verify that international charter vessels are not linked to sanctioned East Asian regimes."
      },
      "abc": {
        "title": "Anti-Bribery & Corruption (AB&C)",
        "content": "Corruption in government agencies, regulatory enforcement, and local government units presents a high risk. Public sector contracts require strict third-party intermediary vetting. Compliance officers must conduct enhanced due diligence (EDD) on all accounts associated with public officials."
      },
      "tax": {
        "title": "Tax Evasion",
        "content": "Tax evasion is historically prevalent due to a large informal cash economy. The Bureau of Internal Revenue (BIR) has stepped up audits on high-net-worth individuals and digital service providers. Transfer pricing rules are increasingly aligned with OECD guidelines, requiring multi-national entities to maintain robust local files."
      },
      "dac": {
        "title": "Digital Assets & Cryptocurrencies (DAC) Exposure",
        "content": "The Philippines has a very high rate of retail crypto adoption, driven by play-to-earn gaming and overseas worker remittances. In 2025, DAC exposure is a key FCR concern. The Bangko Sentral ng Pilipinas (BSP) licenses Virtual Asset Service Providers (VASPs), but enforcement is uneven. Typologies include using crypto gaming tokens to move illicit cash out of the country, laundering scam payouts through unlicensed peer-to-peer (P2P) traders, and using stablecoins to fund casino junket deposits."
      }
    }
  }
};
