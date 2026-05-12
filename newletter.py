# Premium Newsletter Template
# Based on Jivana AI Professional Format

def get_newsletter_css():
    """Complete CSS for professional newsletter"""
    return """
        /* Reset & Base Styles */
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
        body { margin: 0 !important; padding: 0 !important; width: 100% !important; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
        
        /* Header text classes - always light on dark background */
        .header-title { color: #ffffff !important; }
        .header-subtitle { color: #e5e5e7 !important; }
        
        /* Gmail dark mode override - force white text */
        u + .body .header-title { color: #ffffff !important; }
        u + .body .header-subtitle { color: #e5e5e7 !important; }
        u + .body .header-title span { color: #ffffff !important; }
        u + .body .header-subtitle span { color: #e5e5e7 !important; }
        
        /* CSS Variables for adaptive colors */
        :root {
            --text-primary: #1d1d1f;
            --text-secondary: #6e6e73;
            --bg-card: #fafafa;
            --bg-body: #f5f5f7;
            --bg-container: #ffffff;
            --border-color: #e5e5e7;
            --why-care-bg: #fff9e6;
            --why-care-border: #ff9500;
            --why-care-text: #2d1f00;
        }
        
        /* Light Mode (Default) */
        .body-bg { background-color: #f5f5f7; }
        .container-bg { background-color: #ffffff; }
        .header-bg { background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); }
        .text-primary { color: #1d1d1f !important; }
        .text-secondary { color: #6e6e73 !important; }
        .card-bg { background-color: #fafafa; }
        .badge-bg-red { background: linear-gradient(135deg, #ff3b30 0%, #ff6b6b 100%); color: #ffffff; }
        .badge-bg-orange { background: linear-gradient(135deg, #ff9500 0%, #ffb340 100%); color: #ffffff; }
        .badge-bg-blue { background: linear-gradient(135deg, #007aff 0%, #4da3ff 100%); color: #ffffff; }
        .badge-bg-green { background: linear-gradient(135deg, #34c759 0%, #5ed670 100%); color: #ffffff; }
        .border-accent { border-left: 4px solid #ff3b30; }
        .divider { border-top: 1px solid #e5e5e7; }
        .btn-primary { background: linear-gradient(135deg, #ff3b30 0%, #ff6b6b 100%); color: #ffffff !important; }
        .btn-secondary { background-color: #f5f5f7; color: #1d1d1f !important; }
        .badge { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin: 2px; }
        
        /* Dark Mode */
        @media (prefers-color-scheme: dark) {
            :root {
                --text-primary: #f5f5f7;
                --text-secondary: #98989d;
                --bg-card: #2c2c2e;
                --bg-body: #000000;
                --bg-container: #1c1c1e;
                --border-color: #38383a;
                --why-care-bg: #2c2410;
                --why-care-text: #ffd699;
            }
            .body-bg { background-color: #000000 !important; }
            .container-bg { background-color: #1c1c1e !important; }
            .header-bg { background: linear-gradient(135deg, #1c1c1e 0%, #2c2c2e 100%) !important; }
            .header-title { color: #ffffff !important; -webkit-text-fill-color: #ffffff !important; }
            .header-subtitle { color: #e5e5e7 !important; -webkit-text-fill-color: #e5e5e7 !important; }
            .text-primary { color: #f5f5f7 !important; }
            .text-secondary { color: #98989d !important; }
            .card-bg { background-color: #2c2c2e !important; }
            .divider { border-top: 1px solid #38383a !important; }
            .btn-secondary { background-color: #2c2c2e !important; color: #f5f5f7 !important; }
        }
        
        /* Force header text colors in all dark mode scenarios */
        [data-ogsc] .header-title, [data-ogsb] .header-title { color: #ffffff !important; }
        [data-ogsc] .header-subtitle, [data-ogsb] .header-subtitle { color: #e5e5e7 !important; }
        [data-ogsc] .header-title span, [data-ogsb] .header-title span { color: #ffffff !important; }
        [data-ogsc] .header-subtitle span, [data-ogsb] .header-subtitle span { color: #e5e5e7 !important; }
    """

def get_newsletter_header(specialty, date_range="Today", base_url="https://117d8cf8d074.ngrok-free.app", output_folder_name=None):
    """Generate newsletter header with logos and aesthetic image"""
    # Use remote asset URLs
    jivana_logo = "https://relit.jivana.org.in/assets/jivana-white.png"
    relit_logo = "https://relit.jivana.org.in/assets/relit-logo.png"
    aesthetic_img = "https://relit.jivana.org.in/assets/week4.png"
    
    return f"""
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="body-bg" style="background-color: #f5f5f7;">
        <tr>
            <td align="center" style="padding: 20px 0;">
                <!-- Container -->
                <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" class="container-bg" style="max-width: 600px; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); background-color: #ffffff;">
                    
                    <!-- Header with Logos -->
                    <tr>
                        <td class="header-bg" style="padding: 32px 24px; text-align: center; background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%) !important; background-color: #1a1a1a !important;">
                            <!-- Logos Row -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td align="center" style="padding-bottom: 20px;">
                                        <img src="{jivana_logo}" alt="Jivana" style="height: 50px; width: auto; display: inline-block; margin: 0 12px; vertical-align: middle;">
                                        <img src="{relit_logo}" alt="ReLit" style="height: 50px; width: auto; display: inline-block; margin: 0 12px; vertical-align: middle;">
                                    </td>
                                </tr>
                            </table>
                            <!-- Title - Using div with explicit background to prevent Gmail override -->
                            <div style="background-color: #1a1a1a !important; padding: 4px 0; border-radius: 4px;">
                                <h1 class="header-title" style="margin: 0; font-size: 26px; font-weight: 700; line-height: 1.2; color: #ffffff !important;">
                                    <span style="color: #ffffff !important; display: inline-block;">
                                        <i class="fas fa-bolt" style="color: #ff3b30;"></i> Your Research Pulse
                                    </span>
                                </h1>
                                <p class="header-subtitle" style="margin: 8px 0 0; font-size: 15px; font-weight: 400; line-height: 1.4; color: #e5e5e7 !important;">
                                    <span style="color: #e5e5e7 !important; display: inline-block;">
                                        {specialty} • {date_range}
                                    </span>
                                </p>
                            </div>
                            <!-- Hidden div for Gmail dark mode detection -->
                            <div class="gmail-dark-mode-fix" style="display: none; mso-hide: all;">
                                <span style="color: #ffffff !important;">Your Research Pulse</span>
                                <span style="color: #e5e5e7 !important;">{specialty} • {date_range}</span>
                            </div>
                        </td>
                    </tr>
    """

def get_metrics_row(total_papers, must_read, trials, reviews):
    """Generate metrics summary row"""
    return f"""
                    <!-- Metrics Summary -->
                    <tr>
                        <td style="padding: 0;">
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="card-bg" style="background-color: #fafafa;">
                                <tr>
                                    <td class="metric-box" style="width: 25%; padding: 16px; text-align: center; border-right: 1px solid #e5e5e7;">
                                        <span class="text-primary" style="font-size: 32px; font-weight: 700; line-height: 1; display: block;">{total_papers}</span>
                                        <span class="text-secondary" style="font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px; display: block;">Papers</span>
                                    </td>
                                    <td class="metric-box" style="width: 25%; padding: 16px; text-align: center; border-right: 1px solid #e5e5e7;">
                                        <span style="font-size: 32px; font-weight: 700; line-height: 1; display: block; color: #ff3b30 !important;">{must_read}</span>
                                        <span class="text-secondary" style="font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px; display: block;">Must Read</span>
                                    </td>
                                    <td class="metric-box" style="width: 25%; padding: 16px; text-align: center; border-right: 1px solid #e5e5e7;">
                                        <span class="text-primary" style="font-size: 32px; font-weight: 700; line-height: 1; display: block;">{trials}</span>
                                        <span class="text-secondary" style="font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px; display: block;">Trials</span>
                                    </td>
                                    <td class="metric-box" style="width: 25%; padding: 16px; text-align: center;">
                                        <span class="text-primary" style="font-size: 32px; font-weight: 700; line-height: 1; display: block;">{reviews}</span>
                                        <span class="text-secondary" style="font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px; display: block;">Reviews</span>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Main Content -->
                    <tr>
                        <td style="padding: 24px;">
                            
                            <!-- Intro -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="card-bg" style="border-radius: 8px; padding: 16px; background-color: #fafafa; margin-bottom: 24px;">
                                <tr>
                                    <td>
                                        <p style="margin: 0; color: #1d1d1f; font-size: 13px; line-height: 1.5;">
                                            <strong style="color: #1d1d1f; font-weight: 600;">
                                                <i class="fas fa-star" style="color: #ff9500;"></i> Your Top Papers This Week
                                            </strong><br/>
                                            <span style="color: #6e6e73; font-size: 12px;">We analyzed {total_papers} papers and identified the breakthrough findings you need to know. Each summary takes ~3 minutes to read.</span>
                                        </p>
                                    </td>
                                </tr>
                            </table>
                            
                            <!-- Week 1 Aesthetic Image -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 24px;">
                                <tr>
                                    <td>
                                        <img src="https://relit.jivana.org.in/assets/week4.png" alt="Research Pulse Week 4" style="width: 100%; height: auto; display: block; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                                    </td>
                                </tr>
                            </table>
                            
                            <!-- Section Title removed - already in red box above -->
    """

def get_paper_card(paper, analysis, pmid, journal_metrics=None, chart_path=None, base_url=""):
    """Generate a single paper card - uses ComprehensivePaperAnalysis"""
    # Format why_care points (EXACTLY 3 from analysis)
    why_care_html = ""
    for point in analysis.why_care_points:  # Already exactly 3 points
        why_care_html += f"""
                                                <div style="padding-left: 20px; position: relative; margin: 6px 0;">
                                                    <span style="position: absolute; left: 0; font-weight: 700; color: #ff6b00;">▸</span>
                                                    <span style="color: #2d1f00;">{point}</span>
                                                </div>
        """
    
    # Use the LLM-generated impactful snippet (already extracted!)
    highlight = analysis.impactful_snippet
    
    # Journal metrics badge
    journal_badge = ""
    if journal_metrics:
        quartile = journal_metrics.get('quartile', 'N/A')
        h_index = journal_metrics.get('h_index', 0)
        sjr = journal_metrics.get('sjr', 0)
        journal_badge = f"""
                                                <div style="display: inline-block; margin-top: 8px;">
                                                    <span style="background: #e5e5e7; color: #1d1d1f; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 600; margin-right: 4px;">
                                                        {quartile}
                                                    </span>
                                                    <span style="background: #e5e5e7; color: #1d1d1f; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 600; margin-right: 4px;">
                                                        H-index: {h_index}
                                                    </span>
                                                    <span style="background: #e5e5e7; color: #1d1d1f; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 600;">
                                                        SJR: {sjr:.2f}
                                                    </span>
                                                </div>
        """
    
    # Chart embed with base URL support
    chart_html = ""
    if chart_path:
        # Note: chart_path is just the filename, full path is added in run.py
        chart_src = chart_path if base_url else f"charts/{chart_path}"
        chart_html = f"""
                                                <div style="margin: 12px 0; text-align: center;">
                                                    <img src="{chart_src}" alt="Data Visualization" style="max-width: 100%; height: auto; border-radius: 8px; border: 1px solid #e5e5e7;" />
                                                </div>
        """
    
    return f"""
                        <!-- Paper Card -->
                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 24px;">
                            <tr>
                                <td class="card-bg border-accent" style="border-radius: 12px; padding: 20px; background-color: #fafafa; border-left: 4px solid #ff3b30;">
                                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                        <tr>
                                            <td>
                                                <!-- Score Badge -->
                                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                                    <tr>
                                                        <td style="padding-right: 8px;">
                                                            <div style="display: inline-block; text-align: center;">
                                                                <span style="display: block; background: linear-gradient(135deg, #ff3b30 0%, #ff6b6b 100%); color: #ffffff; padding: 8px 16px; border-radius: 20px; font-size: 24px; font-weight: 700;">
                                                                    {analysis.total_score}
                                                                </span>
                                                                <span class="text-secondary" style="display: block; font-size: 9px; font-weight: 600; margin-top: 2px; text-transform: uppercase; letter-spacing: 0.5px;">AI Score</span>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div style="display: inline-block;">
                                                                <span class="badge badge-bg-{analysis.study_color}"><i class="fas fa-bolt"></i> {analysis.impact_label}</span><br/>
                                                                <span class="badge badge-bg-blue"><i class="fas fa-microscope"></i> {analysis.study_type_badge}</span>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </table>
                                                
                                                <!-- Title -->
                                                <h3 class="text-primary" style="margin: 12px 0 8px; font-size: 15px; font-weight: 600; line-height: 1.3;">
                                                    {paper['title']}
                                                </h3>
                                                
                                                <!-- Meta Info -->
                                                <p class="text-secondary" style="margin: 0 0 4px; font-size: 11px; line-height: 1.4;">
                                                    <strong class="text-primary">{paper.get('journal', 'Journal')}</strong> • {paper.get('pub_date', 'Recent')}
                                                </p>
                                                {journal_badge}
                                                
                                                <!-- Highlight Snippet -->
                                                {f'''
                                                <!-- Key Finding (Table for Email Support) -->
                                                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 12px 0;">
                                                    <tr>
                                                        <td bgcolor="#fff3e6" style="background-color: #fff3e6; border-left: 3px solid #ff9500; border-radius: 6px; padding: 10px 12px;">
                                                            <p style="margin: 0; font-size: 11px; line-height: 1.5; color: #2d1f00; font-family: sans-serif;">
                                                                <strong style="font-weight: 600; color: #b45309;">KEY FINDING:</strong>
                                                                <br/>
                                                                <span style="font-size: 14px; color: #ff9500; line-height: 0; vertical-align: -3px;">&ldquo;</span>
                                                                <span style="color: #2d1f00; font-style: italic;">{highlight}</span>
                                                                <span style="font-size: 14px; color: #ff9500; line-height: 0; vertical-align: -3px;">&rdquo;</span>
                                                            </p>
                                                        </td>
                                                    </tr>
                                                </table>
                                                ''' if highlight else ''}
                                                
                                                {chart_html}
                                                
                                                <div class="divider" style="margin: 12px 0; border-top: 1px solid #e5e5e7;"></div>
                                                
                                                <!-- Why You Care (Table for Email Support) -->
                                                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 12px 0;">
                                                    <tr>
                                                        <td bgcolor="#fff9e6" style="background-color: #fff9e6; border-left: 4px solid #ff9500; border-radius: 8px; padding: 12px;">
                                                            <p style="margin: 0 0 8px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #b36200;">
                                                                WHY YOU CARE:
                                                            </p>
                                                            <div style="font-size: 11px; line-height: 1.5; color: #2d1f00;">
                                                                {why_care_html}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </table>
                                                
                                                <!-- Quick Stats (Badges) -->
                                                <div style="margin: 12px 0; text-align: center;">
                                                    <span style="display: inline-block; background-color: #f5f5f7; color: #1d1d1f; padding: 6px 10px; border-radius: 6px; font-size: 11px; font-weight: 500; margin-right: 6px; margin-bottom: 6px; white-space: nowrap;">
                                                        <i class="fas fa-book-medical" style="color: #7c3aed;"></i> {paper.get('journal', 'Journal')}
                                                    </span>
                                                    <span style="display: inline-block; background-color: #f5f5f7; color: #1d1d1f; padding: 6px 10px; border-radius: 6px; font-size: 11px; font-weight: 500; margin-right: 6px; margin-bottom: 6px; white-space: nowrap;">
                                                        <i class="fas fa-file-alt" style="color: #007aff;"></i> {analysis.study_type_badge}
                                                    </span>
                                                    <span style="display: inline-block; background-color: #f5f5f7; color: #1d1d1f; padding: 6px 10px; border-radius: 6px; font-size: 11px; font-weight: 500; margin-bottom: 6px; white-space: nowrap;">
                                                        <i class="fas fa-microscope" style="color: #ff3b30;"></i> PMID: {pmid}
                                                    </span>
                                                </div>
                                                
                                                <!-- CTA Button -->
                                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                                    <tr>
                                                        <td>
                                                            <a href="{base_url if base_url else '.'}/all_papers.html?pmid={pmid}" target="_blank" style="display: inline-block; background: linear-gradient(135deg, #ff3b30 0%, #ff6b6b 100%); color: #ffffff !important; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 13px;">
                                                                Read Full Analysis →
                                                            </a>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
    """

def get_newsletter_footer(specialty="Cardiology"):
    """Generate newsletter footer"""
    return f"""
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f5f5f7; padding: 24px; text-align: center; border-top: 1px solid #e5e5e7;">
                            <p style="margin: 0 0 8px; font-size: 11px; line-height: 1.5; color: #6e6e73 !important;">
                                <strong style="color: #1d1d1f !important;">Powered by Jivana AI + ReLit</strong><br/>
                                Personalized Research Intelligence for Medical Professionals
                            </p>
                            <p style="margin: 8px 0 0; font-size: 10px; line-height: 1.4; color: #98989d !important;">
                                This digest was generated using advanced AI analysis<br/>
                                © 2025 Jivana AI. All rights reserved.
                            </p>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
    """
